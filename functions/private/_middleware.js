// /private/* 는 관리 비밀번호(ADMIN_PASSWORD)를 아는 사람만 열 수 있어요. (브라우저 로그인 창, 아이디는 아무거나)
function same(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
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
  if (!same(pass, env.ADMIN_PASSWORD)) return deny('비밀번호가 맞지 않아요.');
  const res = await next();
  const out = new Response(res.body, res);
  out.headers.set('cache-control', 'private, no-store');
  out.headers.set('x-robots-tag', 'noindex, nofollow');
  return out;
}
