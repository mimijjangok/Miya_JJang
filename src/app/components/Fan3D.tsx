import React, { useEffect, useMemo, useRef } from "react";
import { useNavigate } from "react-router";
import { works, type Work } from "../data/projects";

// 작업 썸네일을 3D 부채꼴로 천천히 돌려 보여 주는 갤러리 (드래그로 회전, 카드를 누르면 상세로 이동)
const IMG = /\.(jpe?g|png|webp)$/i;

export const Fan3D = ({ max = 18, compact = false, source, light = false }: { max?: number; compact?: boolean; source?: Work[]; light?: boolean }) => {
  const nav = useNavigate();
  const ring = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const items = useMemo(() => {
    const base = (source ?? works).filter((w) => w.thumb && IMG.test(w.thumb) && !/icon/.test(w.thumb)).slice(0, max);
    // 작업이 적은 분류도 부채꼴이 비어 보이지 않게 최소 10장이 되도록 반복
    const out: Work[] = [];
    while (base.length && out.length < Math.max(10, base.length)) out.push(base[out.length % base.length]);
    return out;
  }, [max, source]);

  useEffect(() => {
    const el = ring.current, st = stage.current;
    if (!el || !st) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const base = reduce ? 0 : -0.12;
    let a = 0, v = base, drag = false, lx = 0, moved = 0, visible = true, raf = 0;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(st);
    const down = (e: PointerEvent) => { drag = true; moved = 0; lx = e.clientX; };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - lx; lx = e.clientX; moved += Math.abs(dx);
      if (moved > 6) st.setPointerCapture?.(e.pointerId);
      v = dx * 0.25; a += v;
    };
    const up = () => { drag = false; };
    const click = (e: MouseEvent) => {
      if (moved > 6) { e.preventDefault(); return; }
      const card = (e.target as HTMLElement).closest<HTMLElement>("[data-to]");
      if (card) nav(card.dataset.to!);
    };
    st.addEventListener("pointerdown", down);
    st.addEventListener("pointermove", move);
    st.addEventListener("pointerup", up);
    st.addEventListener("pointercancel", up);
    st.addEventListener("click", click);
    const loop = () => {
      if (visible) {
        if (!drag) { v += (base - v) * 0.03; a += v; }
        el.style.transform = `rotateY(${a}deg)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      st.removeEventListener("pointerdown", down); st.removeEventListener("pointermove", move);
      st.removeEventListener("pointerup", up); st.removeEventListener("pointercancel", up);
      st.removeEventListener("click", click);
    };
  }, [nav, items.length]);

  const step = 360 / Math.max(items.length, 1);
  return (
    <section className={`fan3d${compact ? " compact" : " mb-16"}${light ? " light bg-white border border-zinc-200" : " bg-[#05070b]"} relative overflow-hidden select-none`} aria-label="작업 미리보기 갤러리">
      <style>{`
        .fan3d .stage{height:600px;padding-bottom:40px;display:grid;place-items:center;perspective:1800px;cursor:grab;touch-action:pan-y}
        .fan3d .stage:active{cursor:grabbing}
        .fan3d .tilt{transform:rotateX(-14deg) rotateZ(-18deg);transform-style:preserve-3d}
        .fan3d .ring{position:relative;width:0;height:0;transform-style:preserve-3d}
        .fan3d .card{position:absolute;left:0;top:-150px;width:212px;height:300px;transform-origin:0 50%;transform-style:preserve-3d;cursor:pointer}
        .fan3d .face{position:absolute;inset:0;border-radius:16px;overflow:hidden;backface-visibility:hidden;background:#222;box-shadow:0 10px 30px rgba(0,0,0,.5)}
        .fan3d .face img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}
        .fan3d .front::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.45),transparent 40%)}
        .fan3d .back{transform:rotateY(180deg)}
        .fan3d .back img{filter:brightness(.45)}
        .fan3d.compact .stage{height:420px}.fan3d.compact .card{width:160px;height:226px;top:-113px}
        .fan3d.light .stage{height:600px;padding-bottom:40px}.fan3d.light .face{box-shadow:0 8px 24px rgba(0,0,0,.14),0 0 0 1px rgba(0,0,0,.06)}.fan3d.light .front::after{background:linear-gradient(90deg,rgba(0,0,0,.18),transparent 40%)}.fan3d.light .back img{filter:brightness(.8)}
        @media (max-width:640px){.fan3d .face{border-radius:12px}.fan3d .stage{height:470px}.fan3d.light .stage{height:470px}.fan3d .stage{height:400px}.fan3d .card{width:140px;height:198px;top:-99px}}
      `}</style>
      <div className="stage" ref={stage}>
        <div className="tilt">
          <div className="ring" ref={ring}>
            {items.map((w, i) => (
              <div
                key={`${w.slug}-${i}`}
                className="card"
                data-to={w.noDetail ? `/works/${w.category}` : `/works/${w.category}/${w.slug}`}
                style={{ transform: `rotateY(${i * step}deg)` }}
                role="link"
                aria-label={w.name}
              >
                <div className="face front"><img src={w.thumb} alt="" loading="lazy" draggable={false} /></div>
                <div className="face back"><img src={w.thumb} alt="" loading="lazy" draggable={false} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className={`absolute bottom-6 left-0 right-0 px-6 text-center text-xs md:text-sm pointer-events-none break-keep ${light ? "text-zinc-400" : "text-white/60"}`}>
        드래그해서 돌려 보세요 · 카드를 누르면 작업으로 이동해요
      </p>
    </section>
  );
};
