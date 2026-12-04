// ReelsLab 초대 링크: "내용.서명" 형식. 서명은 REELS_SECRET(없으면 ADMIN_PASSWORD)로 만든 HMAC이라
// 비밀 키를 모르면 링크를 위조할 수 없어요. 키를 바꾸면 그동안 보낸 링크는 모두 무효가 돼요.
const enc = new TextEncoder();
const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const fromB64u = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)), (c) => c.charCodeAt(0));

export const inviteKey = (env) => env.REELS_SECRET || env.ADMIN_PASSWORD || '';

async function hmac(key, data) {
  const k = await crypto.subtle.importKey('raw', enc.encode('reelslab-invite:' + key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64u(await crypto.subtle.sign('HMAC', k, enc.encode(data)));
}

/** 받는 사람 메모, 유효 기간(일), 사용 횟수(0 = 제한 없음)로 초대 토큰을 만들어요. */
export async function makeInvite(key, note, days, uses = 0, owner = false) {
  const exp = Math.floor(Date.now() / 1000) + Math.round(days * 86400);
  const data = { n: String(note).slice(0, 40), e: exp };
  if (uses > 0) data.u = Math.floor(uses);
  if (owner) data.o = 1; // 소유자 전용 템플릿(/reels-maker/owner/*)을 쓸 수 있는 링크
  const body = b64u(enc.encode(JSON.stringify(data)));
  return { token: body + '.' + (await hmac(key, body)), exp };
}

/** 맞는 토큰이면 {n, e}를, 아니면 null을 돌려줘요. */
export async function readInvite(key, token) {
  if (!key || typeof token !== 'string' || token.length > 400) return null;
  const [body, sig] = token.split('.');
  if (!body || !sig) return null;
  const want = await hmac(key, body);
  if (want.length !== sig.length) return null;
  let r = 0;
  for (let i = 0; i < want.length; i++) r |= want.charCodeAt(i) ^ sig.charCodeAt(i);
  if (r !== 0) return null;
  try {
    const p = JSON.parse(new TextDecoder().decode(fromB64u(body)));
    return p && typeof p.e === 'number' && p.e > Date.now() / 1000 ? p : null;
  } catch { return null; }
}
