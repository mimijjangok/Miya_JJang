// Cloudflare Pages Functions: /api/ig — 주인 전용 인스타그램 릴스 바로 올리기 (ReelsLab)
// Cloudflare 환경 변수: IG_TOKEN (인스타그램 로그인 액세스 토큰), IG_USER_ID (인스타 프로페셔널 계정 ID),
//                    ADMIN_PASSWORD (주인 비밀번호), 선택 IG_API_VERSION (기본 v25.0). KV 바인딩 ORDER_KV 를 같이 씁니다.
// 흐름: upload(영상 임시 저장, 1시간) → create(릴스 컨테이너 만들기) → status(처리 확인) → publish(게시, 임시 영상 삭제)
// video 단계만 공개: 인스타그램 서버가 영상을 가져갈 때 씁니다(임시 키를 알아야만 받을 수 있어요).

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
function same(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
const KEY = /^[a-f0-9]{32}$/;
const ID = /^[0-9]{5,40}$/;
const MAX = 24 * 1024 * 1024; // KV 한 값 최대 25MB

function cfg(env) {
  const v = env.IG_API_VERSION || 'v25.0';
  return { base: `https://graph.instagram.com/${v}`, token: env.IG_TOKEN, user: env.IG_USER_ID };
}
async function graph(url, init) {
  const r = await fetch(url, init);
  let d = {};
  try { d = await r.json(); } catch { d = {}; }
  return { ok: r.ok && !d.error, d };
}

// 같은 IP의 반복 시도를 잠시 막아요 (Cloudflare 데이터센터별 캐시에 횟수 저장)
const RL = 'https://rate-limit.internal/';
async function rlGet(request, name) {
  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  const key = new Request(RL + name + '/' + encodeURIComponent(ip));
  let n = 0;
  try { const r = await caches.default.match(key); if (r) n = parseInt(await r.text(), 10) || 0; } catch {}
  return { key, n };
}
async function rlAdd(rl, sec) {
  try { await caches.default.put(rl.key, new Response(String(rl.n + 1), { headers: { 'cache-control': 'max-age=' + sec } })); } catch {}
}
const slow = () => new Promise((r) => setTimeout(r, 600));

export async function onRequestGet({ request, env }) {
  const u = new URL(request.url), step = u.searchParams.get('step');
  if (step === 'video') {
    const k = u.searchParams.get('key') || '';
    if (!KEY.test(k) || !env.ORDER_KV) return new Response('not found', { status: 404 });
    const buf = await env.ORDER_KV.get('igvid:' + k, { type: 'arrayBuffer' });
    if (!buf) return new Response('not found', { status: 404 });
    return new Response(buf, { headers: { 'content-type': 'video/mp4', 'content-length': String(buf.byteLength), 'cache-control': 'no-store' } });
  }
  if (step === 'ready') {
    return json({ ready: !!(env.IG_TOKEN && env.IG_USER_ID && env.ADMIN_PASSWORD && env.ORDER_KV) });
  }
  if (step === 'status') {
    const rl = await rlGet(request, 'admin');
    if (rl.n >= 10) return json({ error: 'too_many' }, 429);
    if (!same(request.headers.get('x-password') || '', env.ADMIN_PASSWORD || '\0')) { await rlAdd(rl, 900); await slow(); return json({ error: 'wrong_password' }, 401); }
    const id = u.searchParams.get('id') || '';
    if (!ID.test(id)) return json({ error: 'bad_request' }, 400);
    const c = cfg(env);
    const r = await graph(`${c.base}/${id}?fields=status_code,status&access_token=${encodeURIComponent(c.token)}`);
    return json(r.ok ? { status: r.d.status_code, detail: r.d.status || '' } : { error: 'graph', detail: r.d.error?.message || '' }, r.ok ? 200 : 502);
  }
  return json({ error: 'bad_request' }, 400);
}

export async function onRequestPost({ request, env }) {
  if (!env.IG_TOKEN || !env.IG_USER_ID || !env.ADMIN_PASSWORD || !env.ORDER_KV) return json({ error: 'not_configured' }, 503);
  const rl = await rlGet(request, 'admin');
  if (rl.n >= 10) return json({ error: 'too_many' }, 429);
  if (!same(request.headers.get('x-password') || '', env.ADMIN_PASSWORD)) { await rlAdd(rl, 900); await slow(); return json({ error: 'wrong_password' }, 401); }
  const u = new URL(request.url), step = u.searchParams.get('step'), c = cfg(env);

  if (step === 'upload') {
    const buf = await request.arrayBuffer();
    if (!buf.byteLength || buf.byteLength > MAX) return json({ error: 'too_large' }, 413);
    const k = [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, '0')).join('');
    await env.ORDER_KV.put('igvid:' + k, buf, { expirationTtl: 3600 });
    return json({ key: k });
  }
  let b = {};
  try { b = await request.json(); } catch { return json({ error: 'bad_request' }, 400); }

  if (step === 'create') {
    const k = String(b.key || '');
    if (!KEY.test(k)) return json({ error: 'bad_request' }, 400);
    const videoUrl = `${u.origin}/api/ig?step=video&key=${k}`;
    const body = new URLSearchParams({ media_type: 'REELS', video_url: videoUrl, caption: String(b.caption || '').slice(0, 2200), share_to_feed: 'true', access_token: c.token });
    const r = await graph(`${c.base}/${c.user}/media`, { method: 'POST', body });
    return json(r.ok ? { id: r.d.id } : { error: 'graph', detail: r.d.error?.message || '' }, r.ok ? 200 : 502);
  }
  if (step === 'publish') {
    const id = String(b.id || '');
    if (!ID.test(id)) return json({ error: 'bad_request' }, 400);
    const r = await graph(`${c.base}/${c.user}/media_publish`, { method: 'POST', body: new URLSearchParams({ creation_id: id, access_token: c.token }) });
    if (KEY.test(String(b.key || ''))) await env.ORDER_KV.delete('igvid:' + b.key);
    if (!r.ok) return json({ error: 'graph', detail: r.d.error?.message || '' }, 502);
    const p = await graph(`${c.base}/${r.d.id}?fields=permalink&access_token=${encodeURIComponent(c.token)}`);
    return json({ id: r.d.id, permalink: p.ok ? p.d.permalink : '' });
  }
  return json({ error: 'bad_request' }, 400);
}
