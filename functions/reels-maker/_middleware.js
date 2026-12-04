// /reels-maker/* 는 MI3LEE가 보낸 초대 링크로 들어온 사람만 쓸 수 있어요.
// 초대 링크(?invite=...)로 처음 들어오면 쿠키를 남기고, 그 뒤에는 쿠키로 확인해요.
// 링크 미리보기(카톡 등)용 이미지와 아이콘은 누구나 볼 수 있어요.
import { inviteKey, readInvite } from '../../lib/invite.js';

const OPEN = /^\/reels-maker\/(og\.jpg|thumb\.jpg|icon-\d+\.png)$/;
const COOKIE = 'reelslab_invite';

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

function locked(status, reason) {
  const html = `<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ReelsLab · 초대받은 분만 사용할 수 있어요</title><meta name="robots" content="noindex">
<meta property="og:title" content="ReelsLab · 무료로 만드는 숏폼 릴스"><meta property="og:description" content="MI3LEE가 보낸 초대 링크로 열어 주세요.">
<meta property="og:image" content="https://mi3lee.pages.dev/reels-maker/og.jpg"><link rel="icon" href="/reels-maker/icon-192.png">
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#F4F4F2;color:#111;font-family:Pretendard,-apple-system,"Apple SD Gothic Neo",sans-serif}
main{max-width:360px;padding:40px 28px;text-align:center}img{width:72px;height:72px;border-radius:18px}h1{font-size:22px;margin:20px 0 10px;letter-spacing:-.02em}
p{font-size:15px;line-height:1.7;color:#555;margin:0 0 26px;word-break:keep-all}a{display:inline-block;padding:14px 22px;border-radius:999px;background:#111;color:#fff;text-decoration:none;font-weight:700;font-size:14px;margin:4px}
a.s{background:transparent;color:#111;border:1px solid #111}</style></head><body><main>
<img src="/reels-maker/icon-192.png" alt=""><h1>초대받은 분만 사용할 수 있어요</h1>
<p>${reason}<br>사용을 원하시면 문의를 남겨 주세요.</p>
<a href="/contact">문의하기</a><a class="s" href="/">MI3LEE 홈</a></main></body></html>`;
  return new Response(html, { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
}

function cookieOf(request) {
  const m = (request.headers.get('cookie') || '').match(new RegExp('(?:^|;\\s*)' + COOKIE + '=([^;]+)'));
  return m ? decodeURIComponent(m[1]) : '';
}

export async function onRequest({ request, env, next }) {
  const url = new URL(request.url);
  if (OPEN.test(url.pathname)) return next();
  const key = inviteKey(env);
  if (!key) return locked(503, '초대 설정이 아직 연결되지 않았어요.');

  const given = url.searchParams.get('invite');
  if (given) {
    const rl = await rlGet(request, 'reels-invite');
    if (rl.n >= 10) return locked(429, '시도가 많아 잠시 막혔어요. 15분 뒤 다시 열어 주세요.');
    const inv = await readInvite(key, given);
    if (!inv) { await rlAdd(rl, 900); return locked(403, '초대 링크가 맞지 않거나 기간이 끝났어요.'); }
    url.searchParams.delete('invite');
    const age = Math.max(60, inv.e - Math.floor(Date.now() / 1000));
    return new Response(null, {
      status: 302,
      headers: {
        location: url.pathname + url.search,
        'set-cookie': `${COOKIE}=${encodeURIComponent(given)}; Path=/reels-maker/; Max-Age=${age}; HttpOnly; Secure; SameSite=Lax`,
        'cache-control': 'no-store',
      },
    });
  }

  const tok = cookieOf(request);
  const inv = await readInvite(key, tok);
  if (!inv) return locked(403, 'ReelsLab은 지금 초대 링크로만 열 수 있어요.');

  // 소유자 전용 템플릿 파일은 소유자 초대 링크(o)로 들어온 사람에게만 보내요. 나머지는 없는 파일처럼 404.
  if (url.pathname.startsWith('/reels-maker/owner/') && inv.o !== 1) {
    return new Response('Not found', { status: 404, headers: { 'cache-control': 'private, no-store' } });
  }

  // 사용 횟수 제한: 화면(HTML)을 열 때마다 1번씩 세요. 그림·스크립트 같은 파일은 세지 않아요.
  const isPage = request.method === 'GET' && (request.headers.get('sec-fetch-dest') === 'document' || (request.headers.get('accept') || '').includes('text/html'));
  if (inv.u && isPage && env.ORDER_KV) {
    const k = 'reels-use:' + tok.split('.')[1];
    const used = parseInt((await env.ORDER_KV.get(k)) || '0', 10) || 0;
    if (used >= inv.u) return locked(403, `이 초대 링크의 사용 횟수(${inv.u}번)를 다 썼어요.`);
    const ttl = Math.max(60, inv.e - Math.floor(Date.now() / 1000)) + 86400;
    await env.ORDER_KV.put(k, String(used + 1), { expirationTtl: ttl });
  }
  const res = await next();
  const out = new Response(res.body, res);
  out.headers.set('cache-control', 'private, no-store');
  out.headers.set('x-robots-tag', 'noindex');
  return out;
}
