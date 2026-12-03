import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import type { Work } from "../data/projects";

// AI UX 분류 페이지: 채팅창에 요청이 타이핑되면, 결과로 도구 화면 카드가 '생성'되듯 나타나요.
const PROMPTS: Record<string, string> = {
  "reels-storyboard": "사진 몇 장으로 릴스 콘티를 짜 줘",
  "reels-maker": "글만 바꾸면 되는 9:16 릴스 템플릿 만들어 줘",
  "mockup-studio": "내 디자인을 3D 목업에 끼워 줘",
  "mi3-play": "다 같이 할 수 있는 미니게임을 모아 줘",
};
const CYCLE = 6.4; // 한 작업당 초
const IMG = /\.(jpe?g|png|webp)$/i;

export const PromptDemo = ({ items: src }: { items: Work[] }) => {
  const items = src.filter((w) => w.thumb && IMG.test(w.thumb));
  const nav = useNavigate();
  const [i, setI] = useState(0);
  const [t, setT] = useState(0);
  const paused = useRef(false);
  const reduce = typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (reduce) { setT(4); return; }
    let last = performance.now(), raf = 0;
    const loop = (now: number) => {
      const dt = (now - last) / 1000; last = now;
      if (!paused.current) setT((v) => {
        const nv = v + dt;
        if (nv >= CYCLE) { setI((k) => (k + 1) % Math.max(1, items.length)); return 0; }
        return nv;
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [items.length, reduce]);
  if (!items.length) return null;

  const w = items[i];
  const prompt = PROMPTS[w.slug] ?? `${w.name.split(" · ")[0]} 만들어 줘`;
  const typed = prompt.slice(0, Math.floor(Math.min(1, t / 1.7) * prompt.length));
  const sent = t >= 1.9;
  const gen = t >= 2.1 && t < 3.1;
  const shown = t >= 3.0;
  const reveal = Math.min(1, Math.max(0, (t - 3.0) / 0.7));
  const prog = Math.min(1, Math.max(0, (t - 2.1) / 1.0));
  const open = (x: Work) => nav(x.noDetail ? `/works/${x.category}` : `/works/${x.category}/${x.slug}`);
  const jump = (k: number) => { setI(k); setT(1.9); };

  return (
    <section
      className="prompt-demo relative mb-16 bg-[#05070b] overflow-hidden select-none px-5 py-10 md:py-14"
      aria-label="AI 도구 데모: 요청을 입력하면 도구 화면이 만들어지는 모습"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      <style>{`
        .prompt-demo .caret{display:inline-block;width:2px;height:1.1em;background:#05D920;margin-left:2px;vertical-align:-3px;animation:pdBlink 1s steps(1) infinite}
        @keyframes pdBlink{50%{opacity:0}}
        .prompt-demo .shimmer{background:linear-gradient(100deg,#141821 30%,#1f2530 50%,#141821 70%);background-size:200% 100%;animation:pdShim 1.1s linear infinite}
        @keyframes pdShim{to{background-position:-200% 0}}
        @media (prefers-reduced-motion:reduce){.prompt-demo .caret,.prompt-demo .shimmer{animation:none}}
      `}</style>
      <div className="mx-auto max-w-[680px] flex flex-col gap-5">
        {/* 입력창 */}
        <div className={`flex items-center gap-3 rounded-2xl border px-4 py-3 md:px-5 md:py-4 transition-colors ${sent && t < 2.2 ? "border-[#05D920]" : "border-white/15"} bg-white/[.04]`}>
          <span className="shrink-0 w-7 h-7 rounded-full bg-[#05D920] text-black text-[11px] font-black grid place-items-center">AI</span>
          <div className="flex-1 min-w-0 text-white text-[15px] md:text-lg font-medium truncate">
            {sent ? <span className="text-white/35">무엇이든 만들어 달라고 해 보세요</span> : <>{typed}<span className="caret" /></>}
          </div>
          <span className={`shrink-0 w-9 h-9 rounded-full grid place-items-center text-black font-bold transition-transform ${sent && t < 2.2 ? "scale-90" : ""}`} style={{ background: typed.length === prompt.length || sent ? "#fff" : "rgba(255,255,255,.25)" }}>↑</span>
        </div>

        {/* 보낸 요청 말풍선 */}
        <div className={`self-end max-w-[85%] rounded-2xl rounded-br-md bg-white/10 text-white/90 text-sm md:text-base px-4 py-2.5 transition-all duration-300 ${sent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}>{prompt}</div>

        {/* 결과 카드 */}
        <button
          type="button"
          onClick={() => shown && open(w)}
          className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden text-left border border-white/10"
          aria-label={`${w.name} 작업 보기`}
        >
          {gen || !shown ? (
            <div className={`absolute inset-0 ${t >= 2.1 ? "shimmer" : "bg-white/[.03]"} grid place-items-center`}>
              {t >= 2.1 && (
                <div className="w-1/2 max-w-[260px] text-center">
                  <div className="text-white/70 text-sm mb-3">만들고 있어요…</div>
                  <div className="h-1 rounded-full bg-white/10 overflow-hidden"><div className="h-full bg-[#05D920]" style={{ width: `${prog * 100}%` }} /></div>
                </div>
              )}
            </div>
          ) : null}
          {shown && (
            <>
              <img src={w.thumb} alt="" className="absolute inset-0 w-full h-full object-cover object-top" style={{ clipPath: `inset(0 0 ${100 - reveal * 100}% 0)`, transform: `scale(${1.04 - reveal * 0.04})` }} />
              <div className="absolute left-0 right-0 bottom-0 p-4 md:p-5 bg-gradient-to-t from-black/85 to-transparent" style={{ opacity: reveal }}>
                <div className="text-white text-base md:text-xl font-black">{w.name}</div>
                <div className="text-[#05D920] text-xs md:text-sm font-semibold mt-1">눌러서 작업 보기 →</div>
              </div>
            </>
          )}
        </button>

        {/* 결과 기록 */}
        <div className="flex justify-center gap-2">
          {items.map((x, k) => (
            <button key={x.slug} onClick={() => jump(k)} aria-label={`${x.name} 데모 보기`} className={`w-14 h-10 md:w-16 md:h-11 rounded-lg overflow-hidden border-2 transition-all ${k === i ? "border-[#05D920] opacity-100" : "border-transparent opacity-40 hover:opacity-80"}`}>
              <img src={x.thumb} alt="" className="w-full h-full object-cover object-top" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
