// 초대 링크 만들기 (POST). /private/* 라서 관리 비밀번호로 잠긴 상태에서만 불려요.
import { inviteKey, makeInvite } from '../../lib/invite.js';

export async function onRequestPost({ request, env }) {
  const key = inviteKey(env);
  const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
  if (!key) return json({ error: '초대 설정이 아직 연결되지 않았어요.' }, 503);
  let body = {};
  try { body = await request.json(); } catch {}
  const note = String(body.note || '').trim().slice(0, 40);
  const days = Math.min(365, Math.max(1, parseInt(body.days, 10) || 30));
  const uses = Math.min(999, Math.max(0, parseInt(body.uses ?? 5, 10) || 0));
  const owner = body.owner === true;
  const { token, exp } = await makeInvite(key, note, days, uses, owner);
  const origin = new URL(request.url).origin;
  return json({ url: `${origin}/reels-maker/?invite=${token}`, exp, note, days, uses, owner });
}
