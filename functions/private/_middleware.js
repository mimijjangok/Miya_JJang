// /private/* 는 관리 비밀번호(ADMIN_PASSWORD)를 아는 사람만 열 수 있어요. (브라우저 로그인 창, 아이디는 아무거나)
function same(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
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

export async function onRequest({ request, env, next }) {
  const deny = (msg) =>
    new Response(msg, {
      status: 401,
      headers: {
        'WWW-Authenticate': 'Basic realm="MI3LEE private", charset="UTF-8"',
        'content-type': 'text/plain; charset=utf-8',
        'cache-control': 'no-store',
        'x-robots-tag': 'noindex, nofollow',
      },
    });
  if (!env.ADMIN_PASSWORD) return deny('비공개 설정이 아직 연결되지 않았어요.');
  const h = request.headers.get('authorization') || '';
  if (!h.startsWith('Basic ')) return deny('비밀번호가 필요해요.');
  let pass = '';
  try {
    const raw = atob(h.slice(6));
    const bytes = Uint8Array.from(raw, (c) => c.charCodeAt(0));
    const txt = new TextDecoder().decode(bytes);
    pass = txt.slice(txt.indexOf(':') + 1);
  } catch { return deny('비밀번호가 필요해요.'); }
  const rl = await rlGet(request, 'admin');
  if (rl.n >= 10) return new Response('잠시 뒤 다시 시도해 주세요.', { status: 429, headers: { 'content-type': 'text/plain; charset=utf-8', 'retry-after': '900' } });
  if (!same(pass, env.ADMIN_PASSWORD)) { await rlAdd(rl, 900); await slow(); return deny('비밀번호가 맞지 않아요.'); }
  const res = await next();
  const out = new Response(res.body, res);
  out.headers.set('cache-control', 'private, no-store');
  out.headers.set('x-robots-tag', 'noindex, nofollow');
  return out;
}
