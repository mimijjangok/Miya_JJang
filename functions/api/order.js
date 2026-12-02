// Cloudflare Pages Functions: /api/order
// 포트폴리오 목록 순서 저장. Cloudflare 설정에 KV 바인딩 ORDER_KV 와 환경 변수 ADMIN_PASSWORD 가 있어야 저장됩니다.
// GET  /api/order?cat=<분류>  → { order: [slug, ...], hidden: [slug, ...] }
// POST /api/order  { cat, order, hidden, password } → 비밀번호가 맞으면 저장 (hidden = 목록에서 숨길 작업)

const SLUG = /^[a-z0-9-]{1,80}$/;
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
  const cat = new URL(request.url).searchParams.get('cat') || '';
  if (!SLUG.test(cat) || !env.ORDER_KV) return json({ order: [], hidden: [] });
  const read = async (k) => {
    let v = [];
    try { v = JSON.parse((await env.ORDER_KV.get(k + cat)) || '[]'); } catch { v = []; }
    return Array.isArray(v) ? v.filter((s) => SLUG.test(s)) : [];
  };
  return json({ order: await read('order:'), hidden: await read('hidden:') });
}

export async function onRequestPost({ request, env }) {
  if (!env.ORDER_KV || !env.ADMIN_PASSWORD) return json({ error: 'not_configured' }, 503);
  let b;
  try { b = await request.json(); } catch { return json({ error: 'bad_request' }, 400); }
  const rl = await rlGet(request, 'admin');
  if (rl.n >= 10) return json({ error: 'too_many' }, 429);
  if (!same(String(b.password || ''), env.ADMIN_PASSWORD)) { await rlAdd(rl, 900); await slow(); return json({ error: 'wrong_password' }, 401); }
  const cat = String(b.cat || '');
  const order = Array.isArray(b.order) ? b.order.map(String).filter((s) => SLUG.test(s)).slice(0, 300) : null;
  if (!SLUG.test(cat) || !order) return json({ error: 'bad_request' }, 400);
  const hidden = Array.isArray(b.hidden) ? b.hidden.map(String).filter((s) => SLUG.test(s)).slice(0, 300) : null;
  await env.ORDER_KV.put('order:' + cat, JSON.stringify(order));
  if (hidden) await env.ORDER_KV.put('hidden:' + cat, JSON.stringify(hidden));
  return json({ ok: true, order, hidden: hidden || [] });
}
