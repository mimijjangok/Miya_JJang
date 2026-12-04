import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import type { Work } from "../data/projects";
import { WorkThumb } from "./WorkThumb";

// 로고 쇼케이스 (기업브랜딩 분류 페이지): 가운데 큰 카드에 로고를 하나씩, 양옆 카드가 3D로 넘어가며 바뀌어요.
export const LogoShowcase = ({ items }: { items: Work[] }) => {
  const nav = useNavigate();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const N = items.length;
  const sx = useRef<number | null>(null);

  useEffect(() => {
    if (paused || N < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((v) => (v + 1) % N), 2800);
    return () => clearInterval(id);
  }, [paused, N]);
  if (!N) return null;

  const go = (d: number) => setI((v) => (v + d + N) % N);
  const cur = items[i];
  const open = (w: Work) => nav(w.noDetail ? `/works/${w.category}` : `/works/${w.category}/${w.slug}`);

  return (
    <section
      className="logo-show relative mb-16 bg-[#05070b] overflow-hidden select-none pt-20 md:pt-28"
      aria-label="로고 쇼케이스"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerDown={(e) => (sx.current = e.clientX)}
      onPointerUp={(e) => { if (sx.current !== null && Math.abs(e.clientX - sx.current) > 40) go(e.clientX < sx.current ? 1 : -1); sx.current = null; }}
    >
      <style>{`
        .logo-show .stage{position:relative;height:380px;perspective:1600px;transform-style:preserve-3d}
        .logo-show .lc{position:absolute;left:50%;top:46%;width:min(400px,64vw);aspect-ratio:4/3;border-radius:22px;overflow:hidden;
          transition:transform .8s cubic-bezier(.2,.8,.2,1),opacity .8s,filter .8s;box-shadow:0 30px 70px rgba(0,0,0,.55),0 0 0 1px rgba(255,255,255,.08);cursor:pointer;background:#111}
        .logo-show .lc:focus-visible{outline:3px solid #05D920;outline-offset:4px}
        @media (max-width:640px){.logo-show .stage{height:260px}.logo-show .lc{border-radius:14px}}
        @media (prefers-reduced-motion:reduce){.logo-show .lc{transition:none}}
      `}</style>
      <div className="stage">
        {items.map((w, k) => {
          let off = k - i; if (off > N / 2) off -= N; if (off < -N / 2) off += N;
          const a = Math.abs(off), show = a <= 2;
          const tr = `translate(-50%,-50%) translateX(${off * 58}%) translateZ(${-a * 220}px) rotateY(${-off * 38}deg)`;
          return (
            <button
              key={w.slug}
              className="lc"
              style={{ transform: tr, opacity: show ? (a === 0 ? 1 : a === 1 ? 0.5 : 0) : 0, zIndex: 10 - a, filter: a ? "brightness(.7)" : "none", pointerEvents: show ? "auto" : "none" }}
              onClick={() => (off === 0 ? open(w) : go(off))}
              aria-label={off === 0 ? `${w.name} 작업 보기` : `${w.name}로 넘기기`}
              tabIndex={a === 0 ? 0 : -1}
            >
              <WorkThumb work={w} />
            </button>
          );
        })}
      </div>
      <div className="relative z-20 flex flex-col items-center gap-3 pb-20 md:pb-28 mt-4 px-6 text-center">
        <div className="text-white text-lg md:text-2xl font-black tracking-tight break-keep">{cur.name}</div>
        <div className="flex items-center gap-4 text-white/60 text-sm">
          <button onClick={() => go(-1)} aria-label="이전 로고" className="w-9 h-9 rounded-full border border-white/25 hover:border-[#05D920] hover:text-[#05D920] transition-colors">←</button>
          <span className="font-mono tabular-nums">{String(i + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}</span>
          <button onClick={() => go(1)} aria-label="다음 로고" className="w-9 h-9 rounded-full border border-white/25 hover:border-[#05D920] hover:text-[#05D920] transition-colors">→</button>
        </div>
        <div className="flex">
          {items.map((w, k) => (
            <button key={w.slug} onClick={() => setI(k)} aria-label={`${w.name}로 이동`} className="py-3 px-2 -my-3"><span className="block h-1.5 rounded-full transition-all" style={{ width: k === i ? 22 : 6, background: k === i ? "#05D920" : "rgba(255,255,255,.25)" }} /></button>
          ))}
        </div>
      </div>
    </section>
  );
};
