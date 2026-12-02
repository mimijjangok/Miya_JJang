// Cloudflare Pages Functions: /api/motion-src
// 모션 100 원문(출처) 링크는 관리 비밀번호(ADMIN_PASSWORD)를 아는 사람에게만 알려줘요.
// POST { password } → { url }
const SRC = 'https://tuemarz.notion.site/100-401137c926d5812fa1e8c56de870617b';
const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' },
  });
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

export async function onRequestPost({ request, env }) {
  if (!env.ADMIN_PASSWORD) return json({ error: 'not_configured' }, 503);
  let body = {};
  try { body = await request.json(); } catch { return json({ error: 'bad_request' }, 400); }
  const rl = await rlGet(request, 'admin');
  if (rl.n >= 10) return json({ error: 'too_many' }, 429);
  if (!same(String(body.password || ''), env.ADMIN_PASSWORD)) {
    await rlAdd(rl, 900); await slow();
    return json({ error: 'wrong_password' }, 401);
  }
  return json({ url: SRC });
}
