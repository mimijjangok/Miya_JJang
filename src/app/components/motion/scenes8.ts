import { W, H, Scene, prog, lerp, easeOutBack, easeInOut3, easeOutCubic, easeInCubic, KR, ARCHIVO, roundRect } from "./util";

// 빌더 조쉬 「클로드 모션그래픽 한글 프롬프트 100」 #06, #07을 MI3___LEE가 직접 만든 장면 (원문 프롬프트는 싣지 않음)
// 원래 16초(120 BPM, 8마디) 구성을 8초로 줄여 1마디 = 1초, 1박 = 0.25초로 맞췄어요.

/* ───────── #06 엉킨 선이 직선으로 풀리는 B2B 출시 ───────── */
const T_BG = "#FAFAF8", T_INK = "#1C1C1E", T_BRAND = "#2F6BFF";
const ROWS = [
  ["셀 전압", 3.71, " V", 2], ["온도", 28.4, " °C", 1], ["SOC", 86, " %", 0], ["SOH", 97, " %", 0],
  ["충전 사이클", 412, " 회", 0], ["경고", 0, " 건", 0], ["가동률", 99.2, " %", 1],
] as const;

export const tangleLaunch: Scene & { dur: number } = {
  dur: 8,
  draw(c, t) {
    c.fillStyle = T_BG; c.fillRect(0, 0, W, H);
    const RX = 600, RY = 540, RR = 96;
    const rowY = (i: number) => 330 + i * 70;
    const X0 = 760, X1 = 1360;

    // 7~8마디: 거꾸로 풀려 처음(빈 화면)으로
    const outTable = prog(t, 7.0, 7.4), outStraight = easeInCubic(prog(t, 7.15, 7.75)), outTangle = easeInCubic(prog(t, 7.4, 8.0));
    const ringOut = easeInCubic(prog(t, 7.45, 7.9));

    // 1~2마디: 엉킨 선 진입, 박자마다 매듭이 더 꼬임
    const enter = easeOutCubic(prog(t, 0, 1.6)) * (1 - outTangle);
    const knot = 0.35 + 0.65 * Math.min(1, Math.floor(t / 0.25) / 8) ; // 박자마다 한 단계씩
    if (enter > 0) {
      for (let i = 0; i < 7; i++) {
        const spread = (i - 3) * 64, phi = i * 1.7, w = 0.022 + i * 0.002;
        const sMax = (RX - RR) * enter;
        c.beginPath();
        for (let s = 0; s <= sMax; s += 4) {
          const toRing = s / (RX - RR);
          const loop = 26 * knot * Math.sin(Math.PI * toRing) ;
          const x = s + loop * Math.sin(w * s + phi + t * 1.2) * 1.4;
          const y = RY + spread * (1 - toRing * 0.9) + loop * Math.cos(w * s + phi + t * 1.2) + 30 * Math.sin(s * 0.011 + i);
          s === 0 ? c.moveTo(x, y) : c.lineTo(x, y);
        }
        c.strokeStyle = T_INK; c.lineWidth = 3; c.lineCap = "round"; c.lineJoin = "round"; c.stroke();
      }
    }

    // 3마디: 로고 링 등장
    const ring = easeOutBack(prog(t, 2.0, 2.5)) * (1 - ringOut);
    if (ring > 0) {
      c.save(); c.translate(RX, RY); c.scale(ring, ring);
      c.lineWidth = 14; c.strokeStyle = T_BRAND; c.beginPath(); c.arc(0, 0, RR, 0, Math.PI * 2); c.stroke();
      c.fillStyle = T_INK; c.font = `900 40px ${KR}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("LIBMS", 0, 2);
      c.restore();
    }

    // 4마디: 박자마다 두 가닥씩 링 통과 → 직선
    for (let i = 0; i < 7; i++) {
      const pass = easeInOut3(prog(t, 3 + Math.floor(i / 2) * 0.25, 3 + Math.floor(i / 2) * 0.25 + 0.4)) * (1 - outStraight);
      if (pass <= 0) continue;
      const y = rowY(i), sx = RX + RR + 8, sy = RY + (i - 3) * 12;
      const len = (X1 - sx) * pass;
      c.beginPath(); c.moveTo(sx, sy);
      const bend = Math.min(len, 90);
      c.bezierCurveTo(sx + bend * 0.5, sy, sx + bend * 0.5, lerp(sy, y, bend / 90), sx + bend, lerp(sy, y, bend / 90));
      if (len > 90) c.lineTo(sx + len, y);
      c.strokeStyle = T_BRAND; c.lineWidth = 3; c.stroke();
    }

    // 5~6마디: 직선이 표 행이 되고, 박자마다 한 행씩 값이 채워짐
    const tableA = 1 - outTable;
    for (let i = 0; i < 7; i++) {
      const row = easeOutCubic(prog(t, 4.0, 4.35)) * tableA;
      if (row <= 0) break;
      const y = rowY(i);
      c.globalAlpha = row;
      c.fillStyle = "#EEF3FF"; roundRect(c, X0, y - 26, (X1 - X0), 52, 10); c.fill();
      const [label, val, unit, dp] = ROWS[i];
      c.fillStyle = T_INK; c.font = `600 22px ${KR}`; c.textAlign = "left"; c.textBaseline = "middle"; c.fillText(label, X0 + 22, y + 1);
      const v = easeOutCubic(prog(t, 4.25 + i * 0.25, 4.25 + i * 0.25 + 0.3));
      if (v > 0) {
        c.font = `800 24px ${KR}`; c.textAlign = "right"; c.globalAlpha = row * Math.min(1, v * 2);
        c.fillText((val * v).toFixed(dp) + unit, X1 - 22, y + 1);
        c.globalAlpha = row; c.fillStyle = T_BRAND; c.fillRect(X0 + 200, y - 3, 180 * v * (0.4 + 0.6 * ((i * 37) % 10) / 10), 6);
      }
      c.globalAlpha = 1;
    }

    // 7마디: 한 줄 카피
    const cp = easeOutCubic(prog(t, 6.0, 6.4)) * tableA;
    if (cp > 0) {
      c.save(); c.beginPath(); c.rect(X0, 200, 640, 80); c.clip();
      c.fillStyle = T_INK; c.font = `800 46px ${KR}`; c.textAlign = "left"; c.textBaseline = "alphabetic";
      c.fillText("흩어진 신호를 한 줄로", X0, 262 + (1 - cp) * 70); c.restore();
    }
  },
};

/* ───────── #07 스위스 그리드 행사 오프닝 ───────── */
const S_BG = "#F3F0E8", S_INK = "#111111", S_RED = "#E63A1F";
const M = 80, CW = (W - M * 2) / 12;
const colX = (i: number) => M + i * CW;

export const swissOpening: Scene & { dur: number } = {
  dur: 8,
  draw(c, t) {
    c.fillStyle = S_BG; c.fillRect(0, 0, W, H);
    const out = easeInCubic(prog(t, 7.0, 7.5));       // 블록이 칸을 따라 오른쪽으로 빠짐
    const gridOut = easeInCubic(prog(t, 7.4, 8.0));   // 선이 위로 걷힘

    // 1마디: 그리드 선이 박자마다 그어짐
    for (let i = 0; i <= 12; i++) {
      const g = easeOutCubic(prog(t, i * 0.06, i * 0.06 + 0.35));
      if (g <= 0) continue;
      const top = M + (H - M * 2) * gridOut, bot = M + (H - M * 2) * g;
      if (bot <= top) continue;
      c.strokeStyle = i % 4 === 0 ? "rgba(17,17,17,.35)" : "rgba(17,17,17,.12)"; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(colX(i), top); c.lineTo(colX(i), bot); c.stroke();
    }
    const slide = (a: number) => easeOutCubic(prog(t, a, a + 0.45));
    const dx = out * (W + 200);

    // 2마디: 행사 이름 (레일을 따라 왼쪽에서 미끄러져 칸에 맞물림)
    const tn = slide(1.0);
    if (tn > 0) {
      const x = lerp(-900, colX(0), tn) + dx;
      c.fillStyle = S_INK; c.font = `400 112px ${ARCHIVO}`; c.textAlign = "left"; c.textBaseline = "alphabetic";
      c.fillText("MOTION", x, 300); c.fillText("PROMPT DAY", x, 410);
    }

    // 3마디: 날짜 · 장소
    const blocks: [number, string, string, number][] = [[2.0, "DATE", "2027.01.15 SAT", 0], [2.25, "PLACE", "서울 성수 · 스튜디오 M", 4]];
    blocks.forEach(([a, k, v, col]) => {
      const p = slide(a); if (p <= 0) return;
      const x = lerp(-600, colX(col), p) + dx;
      c.fillStyle = S_INK; c.font = `700 18px ${KR}`; c.textAlign = "left"; c.fillText(k, x, 560);
      c.font = `800 38px ${KR}`; c.fillText(v, x, 610);
    });

    // 4~6마디: 세션이 하나씩 앞 블록을 칸 밖으로 밀어내며 들어옴
    const SESS = [["SESSION 01", "디자인 시스템"], ["SESSION 02", "AI 프롬프트"], ["SESSION 03", "모션 그래픽"]];
    SESS.forEach(([k, v], i) => {
      const a = 3 + i, pin = slide(a), pout = i < 2 ? easeInOut3(prog(t, a + 1, a + 1.45)) : 0;
      if (pin <= 0 || pout >= 1) return;
      const x = lerp(-500, colX(8), pin) + pout * (W - colX(8) + 60) + dx;
      c.save(); c.beginPath(); c.rect(colX(8) - 2, 520, colX(12) - colX(8) + 4, 140); c.clip();
      c.fillStyle = S_INK; c.font = `700 18px ${KR}`; c.textAlign = "left"; c.fillText(k, x, 560);
      c.font = `800 38px ${KR}`; c.fillText(v, x, 610); c.restore();
    });

    // 7마디: 등록 링크
    const lk = slide(6.0);
    if (lk > 0) {
      const x = lerp(-700, colX(0), lk) + dx;
      c.fillStyle = S_INK; c.font = `700 18px ${KR}`; c.fillText("REGISTER", x, 820);
      c.font = `800 44px ${KR}`; c.fillText("mi3lee.pages.dev", x, 876);
      c.fillStyle = S_RED; c.fillRect(x, 894, 360 * easeOutCubic(prog(t, 6.3, 6.7)), 6);
    }

    // 빨간 사각형: 지금 읽을 정보를 가리키며 칸을 옮겨 다님
    const stops: [number, number, number][] = [[1.0, colX(11) - 10, 210], [2.0, colX(3) + 10, 560], [3.0, colX(11) + 10, 560], [4.0, colX(11) + 10, 600], [5.0, colX(11) + 10, 640], [6.0, colX(7), 840]];
    let px = stops[0][1], py = stops[0][2];
    for (let i = 1; i < stops.length; i++) { const k = easeInOut3(prog(t, stops[i][0] - 0.25, stops[i][0])); px = lerp(px, stops[i][1], k); py = lerp(py, stops[i][2], k); }
    const sq = easeOutBack(prog(t, 0.9, 1.2)) * (1 - easeInCubic(prog(t, 7.0, 7.3)));
    if (sq > 0) { const s = 46 * sq; c.fillStyle = S_RED; c.fillRect(px - s / 2, py - s / 2, s, s); }
  },
};
