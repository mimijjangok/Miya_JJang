import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { categories, works } from "../data/projects";

// 끌어서 둘러보는 무한 캔버스 갤러리 (Works 페이지). 베이지 바탕 + 등고선, 흰 액자 썸네일.
const IMG = /\.(jpe?g|png|webp)$/i;
const WW = 2600, WH = 1700; // 캔버스 크기
const C = { bg: "#ECE9E4", line: "#F6F4F0", ink: "#24221F", pill: "#EDEAE4", pillLine: "#C5C0BC" };

const rng = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

type Item = { slug: string; cat: string; name: string; img: string; to: string; x: number; y: number; w: number; h: number };

function layout(): Item[] {
  const r = rng(20261203);
  const list = works.filter((w) => w.thumb && IMG.test(w.thumb) && !/icon/.test(w.thumb));
  const out: Item[] = [];
  list.forEach((w, i) => {
    const big = i % 7 === 0;
    const ws = big ? 300 + r() * 80 : 130 + r() * 130;
    const ar = [1, 4 / 3, 3 / 4, 1.25, 0.8][Math.floor(r() * 5)];
    const wd = Math.round(ws), ht = Math.round(ws / ar);
    let best = { x: 0, y: 0 }, ok = false;
    for (let t = 0; t < 300 && !ok; t++) {
      const x = 80 + r() * (WW - wd - 160), y = 80 + r() * (WH - ht - 160);
      ok = out.every((o) => x + wd + 40 < o.x || o.x + o.w + 40 < x || y + ht + 40 < o.y || o.y + o.h + 40 < y);
      best = { x, y };
    }
    out.push({ slug: w.slug, cat: w.category, name: w.name, img: w.thumb, to: w.noDetail ? `/works/${w.category}` : `/works/${w.category}/${w.slug}`, x: best.x, y: best.y, w: wd, h: ht });
  });
  return out;
}

function contours(): string[] {
  const r = rng(77);
  const paths: string[] = [];
  for (let c = 0; c < 11; c++) {
    const cx = r() * WW, cy = r() * WH, ph = r() * 6, rings = 3 + Math.floor(r() * 5);
    for (let k = 0; k < rings; k++) {
      const base = 50 + k * 46 + r() * 10;
      let d = "";
      for (let a = 0; a <= 64; a++) {
        const t = (a / 64) * Math.PI * 2;
        const rad = base * (1 + 0.22 * Math.sin(3 * t + ph) + 0.12 * Math.sin(5 * t + ph * 2) + 0.06 * Math.sin(2 * t + k));
        d += `${a ? "L" : "M"}${(cx + Math.cos(t) * rad * 1.3).toFixed(1)} ${(cy + Math.sin(t) * rad).toFixed(1)}`;
      }
      paths.push(d + "Z");
    }
  }
  return paths;
}

export const ArchiveCanvas = () => {
  const nav = useNavigate();
  const items = useMemo(layout, []);
  const lines = useMemo(contours, []);
  const [cat, setCat] = useState("all");
  const box = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLAnchorElement | null)[]>([]);
  const view = useRef({ x: 0, y: 0, s: 0.8, vx: 0, vy: 0, ts: 0.8, go: null as null | { x: number; y: number; s: number } });
  const catRef = useRef(cat); catRef.current = cat;

  useEffect(() => {
    const el = box.current, wd = world.current; if (!el || !wd) return;
    const v = view.current;
    const fit = () => { const mob = el.clientWidth < 640; v.s = v.ts = mob ? 0.5 : 0.8; v.x = el.clientWidth / 2 - (WW / 2) * v.s; v.y = el.clientHeight / 2 - (WH / 2) * v.s; };
    fit();
    let drag = false, lx = 0, ly = 0, moved = 0, raf = 0, visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting)); io.observe(el);
    const down = (e: PointerEvent) => { if ((e.target as HTMLElement).closest("[data-ui]")) return; drag = true; moved = 0; lx = e.clientX; ly = e.clientY; v.vx = v.vy = 0; el.setPointerCapture(e.pointerId); el.style.cursor = "grabbing"; };
    const move = (e: PointerEvent) => { if (!drag) return; const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY; moved += Math.abs(dx) + Math.abs(dy); v.x += dx; v.y += dy; v.vx = dx; v.vy = dy; v.go = null; };
    const up = (e: PointerEvent) => {
      if (!drag) return; drag = false; el.style.cursor = "grab";
      if (moved < 6) { const hit = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>("[data-to]"); if (hit && hit.style.pointerEvents !== "none") nav(hit.dataset.to!); }
    };
    const wheel = (e: WheelEvent) => { if (!e.ctrlKey) return; e.preventDefault(); zoomAt(e.offsetX, e.offsetY, v.ts * (e.deltaY < 0 ? 1.08 : 0.92)); };
    const zoomAt = (px: number, py: number, ns: number) => { ns = Math.max(0.35, Math.min(1.6, ns)); const k = ns / v.s; v.x = px - (px - v.x) * k; v.y = py - (py - v.y) * k; v.s = v.ts = ns; };
    (el as any).__zoom = (f: number) => zoomAt(el.clientWidth / 2, el.clientHeight / 2, v.s * f);
    (el as any).__reset = fit;
    // 분류를 고르면 그 분류 작업들이 화면에 다 보이게 부드럽게 이동
    (el as any).__focus = (c: string) => {
      const sel = items.filter((it) => c === "all" || it.cat === c); if (!sel.length) return;
      const x0 = Math.min(...sel.map((i) => i.x)), y0 = Math.min(...sel.map((i) => i.y));
      const x1 = Math.max(...sel.map((i) => i.x + i.w)), y1 = Math.max(...sel.map((i) => i.y + i.h));
      const W = el.clientWidth, H = el.clientHeight, top = W < 640 ? 150 : 110;
      const ns = c === "all" ? (W < 640 ? 0.5 : 0.8) : Math.max(0.3, Math.min(1.1, (W - 80) / (x1 - x0), (H - top - 40) / (y1 - y0)));
      v.vx = v.vy = 0;
      v.go = c === "all" ? { x: W / 2 - (WW / 2) * ns, y: H / 2 - (WH / 2) * ns, s: ns } : { x: W / 2 - ((x0 + x1) / 2) * ns, y: top + (H - top) / 2 - ((y0 + y1) / 2) * ns, s: ns };
    };
    (el as any).__pan = (dx: number) => { v.vx = dx / 14; };
    el.addEventListener("pointerdown", down); el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    el.addEventListener("wheel", wheel, { passive: false });
    const loop = () => {
      raf = requestAnimationFrame(loop); if (!visible) return;
      if (v.go && !drag) { v.x += (v.go.x - v.x) * 0.1; v.y += (v.go.y - v.y) * 0.1; v.s += (v.go.s - v.s) * 0.1; v.ts = v.s; if (Math.abs(v.go.x - v.x) + Math.abs(v.go.y - v.y) < 0.5) v.go = null; }
      else if (!drag) { v.x += v.vx; v.y += v.vy; v.vx *= 0.92; v.vy *= 0.92; }
      // 캔버스 밖으로 너무 나가지 않게
      const W = el.clientWidth, H = el.clientHeight;
      if (!v.go) { v.x = Math.min(W * 0.6, Math.max(W * 0.4 - WW * v.s, v.x)); v.y = Math.min(H * 0.6, Math.max(H * 0.4 - WH * v.s, v.y)); }
      wd.style.transform = `translate(${v.x}px, ${v.y}px) scale(${v.s})`;
      const cx = W / 2, cy = H / 2, R = Math.hypot(W, H) / 2;
      items.forEach((it, i) => {
        const n = cards.current[i]; if (!n) return;
        const sx = v.x + (it.x + it.w / 2) * v.s, sy = v.y + (it.y + it.h / 2) * v.s;
        const d = Math.hypot(sx - cx, sy - cy) / R;
        const match = catRef.current === "all" || it.cat === catRef.current;
        const o = Math.max(0.15, 1 - Math.max(0, d - 0.45) * 1.5) * (match ? 1 : 0.1);
        n.style.opacity = o.toFixed(3); n.style.pointerEvents = match ? "auto" : "none";
      });
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); el.removeEventListener("pointerdown", down); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); el.removeEventListener("wheel", wheel); };
  }, [items, nav]);

  const call = (fn: string, a?: number | string) => (box.current as any)?.[fn]?.(a);
  const pill = (on: boolean) => ({ background: on ? C.ink : C.pill, color: on ? "#fff" : C.ink, borderColor: on ? C.ink : C.pillLine });
  const round = { background: "#fff", color: C.ink, boxShadow: "0 2px 10px rgba(0,0,0,.08)" } as React.CSSProperties;

  return (
    <section className="archive-wrap mb-16 px-6 py-8 md:px-14 md:py-12" style={{ background: C.bg }} aria-label="Mi3lee Gallery">
      {/* 제목 + 분류 필터: 캔버스 위 별도 줄 */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-6 md:mb-8" style={{ color: C.ink }}>
        <div>
          <h2 className="text-3xl md:text-5xl leading-none font-medium tracking-tight">Mi3lee Gallery</h2>
          <p className="text-xs md:text-sm mt-3 opacity-60">@mi3___lee · 끌어서 둘러보세요</p>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-1 px-1">
          {[{ slug: "all", category: "All" }, ...categories].map((c) => (
            <button key={c.slug} onClick={() => { setCat(c.slug); call("__focus", c.slug as any); }} className="shrink-0 px-4 py-2 rounded-full border text-[13px] font-medium transition-colors" style={pill(cat === c.slug)}>
              {c.category}
            </button>
          ))}
        </div>
      </div>

    <div
      ref={box}
      className="archive-canvas relative overflow-hidden select-none h-[480px] md:h-[620px]"
      style={{ background: C.bg, cursor: "grab", touchAction: "none", boxShadow: "inset 0 0 0 1px rgba(36,34,31,.08)" }}
      aria-label="작업 캔버스: 끌어서 둘러보고, 썸네일을 누르면 작업으로 이동해요"
    >
      <div ref={world} className="absolute left-0 top-0 origin-top-left" style={{ width: WW, height: WH }}>
        <svg width={WW} height={WH} className="absolute inset-0" aria-hidden>
          {lines.map((d, i) => <path key={i} d={d} fill="none" stroke={C.line} strokeWidth={2} />)}
        </svg>
        {items.map((it, i) => (
          <a
            key={it.slug}
            ref={(n) => (cards.current[i] = n)}
            data-to={it.to}
            href={it.to}
            onClick={(e) => e.preventDefault()}
            draggable={false}
            className="ac-card absolute block bg-white p-[6px]"
            style={{ left: it.x, top: it.y, width: it.w, height: it.h, boxShadow: "0 8px 22px rgba(36,34,31,.10)", transition: "opacity .35s" }}
            aria-label={it.name}
            title={it.name}
          >
            <img src={it.img} alt="" loading="lazy" draggable={false} className="w-full h-full object-cover pointer-events-none" />
          </a>
        ))}
      </div>

      {/* 좌우 이동 · 확대 축소 */}
      <button data-ui aria-label="왼쪽으로" onClick={() => call("__pan", 600)} className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full grid place-items-center text-lg" style={round}>←</button>
      <button data-ui aria-label="오른쪽으로" onClick={() => call("__pan", -600)} className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full grid place-items-center text-lg" style={round}>→</button>
      <div data-ui className="absolute right-4 bottom-4 flex items-center gap-4 text-lg px-4 py-1.5 rounded-full" style={round}>
        <button aria-label="축소" onClick={() => call("__zoom", 0.8)}>−</button>
        <button aria-label="처음 위치로" onClick={() => call("__reset")} className="text-base">⊙</button>
        <button aria-label="확대" onClick={() => call("__zoom", 1.25)}>+</button>
      </div>
    </div>
      <style>{`.archive-canvas .ac-card:hover{box-shadow:0 14px 34px rgba(36,34,31,.18)!important;outline:2px solid ${C.ink}}.no-scrollbar::-webkit-scrollbar{display:none}.no-scrollbar{scrollbar-width:none}`}</style>
    </section>
  );
};
