import { W, H, Scene, prog, lerp, clamp, easeOutBack, easeInOut3, easeOutCubic, easeInCubic, KR, roundRect } from "./util";
import { cursor } from "./scenes4";

// #100 구독 버튼까지 5초 채널 인트로 (120 BPM, 10박 = 5초)
const BG = "#F4F1EA", INK = "#121212", RED = "#FF0033";
const NAME = "MI3___LEE";

export const channelIntro: Scene & { dur: number } = {
  dur: 5,
  draw(c, t) {
    c.fillStyle = BG; c.fillRect(0, 0, W, H);
    const CY = H / 2 - 40, S = 200, R = 48;
    c.font = `900 132px ${KR}`;
    const nw = c.measureText(NAME).width, gap = 56, total = S + gap + nw;
    const logoX0 = W / 2, logoX1 = W / 2 - total / 2 + S / 2, nameX = W / 2 - total / 2 + S + gap;
    const slide = easeInOut3(prog(t, 1.5, 2.1));
    const lx = lerp(logoX0, logoX1, slide);

    // 9~10박: 모두 점으로 수축 (마지막 프레임 = 첫 프레임: 가운데 작은 점)
    const shrink = easeInCubic(prog(t, 4.0, 4.6));
    const dotIn = t >= 4.55;
    c.save();
    c.translate(W / 2, CY); c.scale(1 - shrink, 1 - shrink); c.translate(-W / 2, -CY);
    if (shrink < 1) {
      // 1~3박: 점 → 로고 윤곽 한 획 → 채움
      const toTop = easeInOut3(prog(t, 0.08, 0.32));
      const trace = easeInOut3(prog(t, 0.32, 1.1));
      const fill = easeOutCubic(prog(t, 1.05, 1.45));
      if (trace <= 0) {
        const r = 10 + 4 * Math.sin(prog(t, 0, 0.32) * Math.PI);
        c.fillStyle = INK; c.beginPath(); c.arc(lx, lerp(CY, CY - S / 2, toTop), r, 0, Math.PI * 2); c.fill();
      } else {
        const per = 4 * (S - 2 * R) + 2 * Math.PI * R;
        c.save();
        // 위쪽 가운데에서 시작하는 둥근 사각형 경로
        c.beginPath(); const x = lx - S / 2, y = CY - S / 2;
        c.moveTo(lx, y); c.arcTo(x + S, y, x + S, y + S, R); c.arcTo(x + S, y + S, x, y + S, R); c.arcTo(x, y + S, x, y, R); c.arcTo(x, y, x + S, y, R); c.closePath();
        if (fill > 0) { c.fillStyle = RED; c.globalAlpha = fill; c.fill(); c.globalAlpha = 1; }
        c.setLineDash([per * trace, per]); c.lineWidth = 10; c.lineCap = "round"; c.strokeStyle = fill > 0 ? RED : INK; c.stroke();
        c.restore();
        // 재생 삼각형
        const p = easeOutBack(prog(t, 1.2, 1.5));
        if (p > 0) {
          c.save(); c.translate(lx + 8, CY); c.scale(p, p);
          c.fillStyle = "#fff"; c.beginPath(); c.moveTo(-30, -40); c.lineTo(46, 0); c.lineTo(-30, 40); c.closePath(); c.fill(); c.restore();
        }
      }

      // 4~5박: 채널 이름이 마스크 선 위로
      const rise = easeOutCubic(prog(t, 1.85, 2.45));
      const base = CY + 46;
      if (rise > 0) {
        c.save(); c.beginPath(); c.rect(nameX - 20, CY - 140, nw + 40, 140 + 66); c.clip();
        c.fillStyle = INK; c.font = `900 132px ${KR}`; c.textBaseline = "alphabetic";
        c.fillText(NAME, nameX, base + (1 - rise) * 170); c.restore();
      }

      // 6~7박: 밑줄 → 알약 "구독" 버튼, 커서 진입
      const line = easeOutCubic(prog(t, 2.5, 2.8));
      const morph = easeInOut3(prog(t, 2.8, 3.2));
      const press = prog(t, 3.5, 3.58) * (1 - prog(t, 3.58, 3.72));
      const subbed = t >= 3.58;
      if (line > 0) {
        const bw = subbed ? 300 : 250, bh = 92;
        const ux = nameX, uy = base + 26, uw = nw * line, uh = 10;
        const px = nameX + nw / 2 - bw / 2 - 40, py = base + 96;
        const x = lerp(ux, px, morph), y = lerp(uy, py, morph), w = lerp(uw, bw, morph), h = lerp(uh, bh, morph);
        c.save(); c.translate(x + w / 2, y + h / 2); c.scale(1 - press * 0.06, 1 - press * 0.06);
        roundRect(c, -w / 2, -h / 2, w, h, h / 2);
        c.fillStyle = subbed ? "#E3E1DC" : morph < 0.5 ? INK : RED; c.fill();
        const tk = prog(t, 3.0, 3.25);
        if (tk > 0) {
          c.globalAlpha = tk; c.fillStyle = subbed ? "#5F5F5F" : "#fff"; c.font = `800 42px ${KR}`; c.textAlign = "center"; c.textBaseline = "middle";
          c.fillText(subbed ? "구독중" : "구독", 0, 2);
        }
        c.restore();
        // 종 아이콘 (구독중이 되면 한 번 흔들림)
        const bell = prog(t, 3.1, 3.3);
        if (bell > 0) {
          const sw = t > 3.58 ? Math.sin(prog(t, 3.6, 4.0) * Math.PI * 4) * (1 - prog(t, 3.6, 4.0)) * 0.5 : 0;
          const bx = px + (subbed ? 300 : 250) + 70, by = py + bh / 2;
          c.save(); c.globalAlpha = bell; c.translate(bx, by - 26); c.rotate(sw);
          c.fillStyle = INK; c.beginPath(); c.moveTo(-26, 26); c.quadraticCurveTo(-26, -22, 0, -22); c.quadraticCurveTo(26, -22, 26, 26); c.lineTo(32, 34); c.lineTo(-32, 34); c.closePath(); c.fill();
          c.beginPath(); c.arc(0, 42, 9, 0, Math.PI * 2); c.fill(); c.beginPath(); c.arc(0, -26, 6, 0, Math.PI * 2); c.fill();
          c.restore();
        }
        // 커서
        const ci = easeOutCubic(prog(t, 3.0, 3.45)), co = prog(t, 3.75, 4.0);
        if (ci > 0 && co < 1) {
          const tx = px + bw / 2 + 10, ty = py + bh / 2 + 4;
          c.save(); c.globalAlpha = 1 - co; cursor(c, lerp(W + 40, tx, ci), lerp(H + 40, ty, ci), press * 4); c.restore();
        }
      }
    }
    c.restore();
    if (dotIn) {
      const r = 10 * easeOutCubic(prog(t, 4.55, 5));
      c.fillStyle = INK; c.beginPath(); c.arc(W / 2, CY, r, 0, Math.PI * 2); c.fill();
    }
    void clamp;
  },
};
