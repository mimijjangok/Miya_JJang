import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router";

// 캐릭터 카드가 앞 카드를 뱀처럼 따라오다가, 누르면 해처럼 활짝 펼쳐지는 섹션 (캐릭터 분류 페이지)
type Card = { img: string; slug: string; bg: string; label: string };
const CARDS: Card[] = [
  { img: "/works/character/babystar-main.png", slug: "babystar", bg: "#FFD84D", label: "아기별" },
  { img: "/works/character/moru-main.png", slug: "moru", bg: "#8ED1FC", label: "모루" },
  { img: "/works/character/modi-main.png", slug: "modi", bg: "#FF9DB0", label: "모디" },
  { img: "/works/character/miya-main.png", slug: "miya", bg: "#C3B5FF", label: "MIYA" },
  { img: "/works/character/babystar-mug.png", slug: "babystar", bg: "#FFF1B8", label: "아기별 머그" },
  { img: "/works/character/moru-keyring.png", slug: "moru", bg: "#D6F0FF", label: "모루 키링" },
  { img: "/works/character/modi-wink-mug.png", slug: "modi", bg: "#FFD6DE", label: "모디 머그" },
  { img: "/works/character/babystar-cushion.png", slug: "babystar", bg: "#FFE58A", label: "아기별 쿠션" },
  { img: "/works/character/moru-phonecase.png", slug: "moru", bg: "#BDE6FF", label: "모루 폰케이스" },
  { img: "/works/character/modi-springnote.png", slug: "modi", bg: "#FFC2CF", label: "모디 노트" },
];
const SPACING = 0.32; // 카드 사이 간격 (카드 너비 대비)
const HIST = 600;

export const MagneticFlow = () => {
  const box = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLButtonElement | null)[]>([]);
  const nav = useNavigate();

  useEffect(() => {
    const el = box.current; if (!el) return;
    const N = CARDS.length;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = el.clientWidth, H = el.clientHeight;
    const lead = { x: W / 2, y: H / 2 };
    const hist: { x: number; y: number }[] = Array.from({ length: 2 }, () => ({ x: W / 2, y: H / 2 }));
    const cur = CARDS.map(() => ({ x: W / 2, y: H / 2, r: 0 }));
    let mode: "snake" | "burst" = reduce ? "burst" : "snake";
    let pointer: { x: number; y: number } | null = null, lastMove = -1e9, lastUser = -1e9, modeAt = performance.now();
    let visible = true, raf = 0;

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting)); io.observe(el);
    const ro = new ResizeObserver(() => { W = el.clientWidth; H = el.clientHeight; }); ro.observe(el);
    const move = (e: PointerEvent) => { const b = el.getBoundingClientRect(); pointer = { x: e.clientX - b.left, y: e.clientY - b.top }; lastMove = performance.now(); lastUser = lastMove; };
    const leave = () => { pointer = null; };
    let downAt: { x: number; y: number } | null = null;
    const down = (e: PointerEvent) => { downAt = { x: e.clientX, y: e.clientY }; };
    const click = (e: PointerEvent) => {
      if (!downAt || Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) > 12) { downAt = null; return; }
      downAt = null;
      const hit = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
      const btn = hit?.closest<HTMLButtonElement>("button[data-slug]");
      if (btn && mode === "burst") { nav(`/works/character/${btn.dataset.slug}`); return; }
      mode = mode === "snake" ? "burst" : "snake"; modeAt = performance.now(); lastUser = modeAt;
    };
    el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave); el.addEventListener("pointerdown", down); el.addEventListener("pointerup", click);

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const t = now / 1000;
      const cw = W < 640 ? 100 : 150, ch = W < 640 ? 128 : 190;
      // 사용자가 가만히 있으면 저절로 모였다 펼쳤다 반복
      if (!reduce && now - lastUser > 9000) {
        const span = now - modeAt;
        if (mode === "snake" && span > 5500) { mode = "burst"; modeAt = now; }
        else if (mode === "burst" && span > 3000) { mode = "snake"; modeAt = now; }
      }
      const target = pointer && now - lastMove < 2500
        ? pointer
        : { x: W / 2 + Math.sin(t * 0.7) * W * 0.32, y: H / 2 + Math.sin(t * 1.13) * H * 0.22 };
      lead.x += (target.x - lead.x) * 0.1; lead.y += (target.y - lead.y) * 0.1;
      const last = hist[hist.length - 1];
      if (Math.hypot(lead.x - last.x, lead.y - last.y) > 1.5) { hist.push({ x: lead.x, y: lead.y }); if (hist.length > HIST) hist.shift(); }
      // 앞 카드에서 일정 거리만큼 떨어진 경로 위 점을 차례로 찾기
      const gap = cw * SPACING, pts: { x: number; y: number; ax: number }[] = [];
      { let j = hist.length - 1, acc = 0, need = 0;
        let px = lead.x, py = lead.y;
        for (let i = 0; i < N; i++) {
          need = i * gap;
          while (j > 0 && acc < need) { const a = hist[j], b2 = hist[j - 1]; const d = Math.hypot(a.x - b2.x, a.y - b2.y); if (acc + d >= need) { const f = (need - acc) / d; px = a.x + (b2.x - a.x) * f; py = a.y + (b2.y - a.y) * f; break; } acc += d; j--; px = hist[j].x; py = hist[j].y; }
          const ref = hist[Math.max(0, j - 3)];
          pts.push({ x: px, y: py, ax: px - ref.x });
        } }
      const R = Math.min(W, H) * 0.31, cy = H / 2 - 18;
      for (let i = 0; i < N; i++) {
        let tx: number, ty: number, tr: number;
        if (mode === "burst") {
          const a = -90 + (i * 360) / N;
          tx = W / 2 + Math.cos((a * Math.PI) / 180) * R; ty = cy + Math.sin((a * Math.PI) / 180) * R; tr = a + 90;
        } else {
          const p = pts[i];
          tx = p.x; ty = p.y; tr = Math.max(-22, Math.min(22, p.ax * 0.6)) + (i % 2 ? -4 : 4);
        }
        const k = mode === "burst" ? 0.09 : 0.35, c = cur[i];
        c.x += (tx - c.x) * k; c.y += (ty - c.y) * k;
        let dr = tr - c.r; dr = ((dr + 540) % 360) - 180; c.r += dr * 0.12;
        const node = els.current[i];
        if (node) {
          node.style.width = `${cw}px`; node.style.height = `${ch}px`;
          node.style.transform = `translate(${c.x - cw / 2}px, ${c.y - ch / 2}px) rotate(${c.r}deg)`;
        }
      }
      el.dataset.mode = mode;
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); el.removeEventListener("pointerdown", down); el.removeEventListener("pointerup", click);
    };
  }, [nav]);

  return (
    <section
      ref={box}
      className="mflow relative mb-16 bg-[#05070b] overflow-hidden select-none h-[480px] md:h-[600px] cursor-pointer"
      aria-label="캐릭터 카드 모션: 누르면 펼쳐지고, 펼쳐진 카드를 누르면 작업으로 이동해요"
    >
      <style>{`
        .mflow .card{position:absolute;left:0;top:0;border-radius:18px;overflow:hidden;box-shadow:0 14px 34px rgba(0,0,0,.45);display:flex;flex-direction:column;padding:10px;border:0;cursor:pointer;will-change:transform}
        .mflow .card img{flex:1;min-height:0;width:100%;object-fit:contain;pointer-events:none}
        .mflow .card span{font-size:11px;font-weight:800;color:#111;text-align:left;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .mflow[data-mode="burst"] .card:hover{outline:3px solid #05D920;outline-offset:2px}
        @media (max-width:640px){.mflow .card{border-radius:13px;padding:7px}.mflow .card span{font-size:9px}}
      `}</style>
      {CARDS.map((c, i) => (
        <button
          key={i}
          ref={(n) => (els.current[i] = n)}
          data-slug={c.slug}
          className="card"
          style={{ background: c.bg, zIndex: CARDS.length - i }}
          aria-label={`${c.label} 작업 보기`}
        >
          <img src={c.img} alt="" loading="lazy" draggable={false} />
          <span>{c.label}</span>
        </button>
      ))}
      <p className="absolute bottom-5 left-0 right-0 px-6 text-center text-xs md:text-sm text-white/55 pointer-events-none break-keep">
        마우스를 움직이면 카드가 따라와요 · 누르면 펼쳐지고, 펼친 카드를 누르면 작업으로 이동해요
      </p>
    </section>
  );
};
