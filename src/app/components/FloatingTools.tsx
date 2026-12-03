import React from "react";
import { Link } from "react-router";

// 직접 만든 도구들을 어두운 바탕 위에 떠 있는 카드로 흩어 보여 주는 섹션
type Tool = { name: string; tag: string; img: string; href: string; internal?: boolean; d: [number, number]; m: [number, number] };
const TOOLS: Tool[] = [
  { name: "릴스 콘티 보드", tag: "무료", img: "/works/ai/reels-board-promo-poster.jpg", href: "/reels-board/", d: [6, 8], m: [5, 6] },
  { name: "ReelsLab", tag: "초대 전용", img: "/works/ai/reels-maker-promo-poster.jpg", href: "/contact", internal: true, d: [22, 50], m: [53, 10] },
  { name: "Mockup3D", tag: "무료", img: "/works/ai/mockup-main.jpg", href: "/mockup/", d: [40, 12], m: [29, 31] },
  { name: "MI3 PLAY", tag: "게임 11개", img: "/works/ai/play-promo-poster.jpg", href: "/play/", d: [57, 54], m: [5, 54] },
  { name: "미야 운세 타로", tag: "무료", img: "/taromiya/og.jpg", href: "/taromiya/", d: [73, 9], m: [53, 56] },
  { name: "Motion Prompt", tag: "모션 12", img: "/works/motion-banner.jpg", href: "/motion-prompt", internal: true, d: [84, 52], m: [29, 77] },
];

export const FloatingTools = () => (
  <section className="ftools relative mb-16 rounded-[28px] bg-[#05070b] overflow-hidden" aria-label="도구 모아 보기">
    <style>{`
      .ftools{height:640px}
      .ftools .fc{position:absolute;left:var(--x);top:var(--y);width:170px;animation:ftFloat var(--dur) ease-in-out var(--dl) infinite alternate;z-index:1}
      .ftools .fc:hover,.ftools .fc:focus-visible{z-index:5}
      .ftools .in{display:flex;flex-direction:column;gap:6px;height:226px;padding:7px;border-radius:10px;background:#0e1116;border:1px solid rgba(255,255,255,.09);box-shadow:0 18px 40px rgba(0,0,0,.55);transition:transform .45s cubic-bezier(.2,.8,.2,1),border-color .3s}
      .ftools .fc:hover .in,.ftools .fc:focus-visible .in{transform:translateY(-10px) scale(1.07);border-color:#05D920}
      .ftools .top{font-size:8px;letter-spacing:.18em;color:rgba(255,255,255,.35);text-align:center}
      .ftools .img{flex:1;border-radius:6px;overflow:hidden;background:#000}
      .ftools .img img{width:100%;height:100%;object-fit:cover;display:block}
      .ftools .meta{display:flex;justify-content:space-between;font-size:10px;color:rgba(255,255,255,.75)}
      .ftools .meta b{font-weight:700;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ftools .meta span{flex-shrink:0;margin-left:4px}.ftools .meta span{color:#05D920}
      @keyframes ftFloat{from{transform:translateY(0)}to{transform:translateY(-12px)}}
      @media (max-width:767px){.ftools{height:760px}.ftools .madeby{display:none}.ftools .fc{left:var(--mx);top:var(--my);width:120px}.ftools .in{height:162px}.ftools .meta{font-size:9px}}
      @media (prefers-reduced-motion:reduce){.ftools .fc{animation:none}.ftools .in{transition:none}}
    `}</style>
    <p className="madeby absolute left-0 right-0 top-6 text-center text-xs tracking-[0.3em] text-white/40 uppercase">Made by MI3___LEE</p>
    {TOOLS.map((t, i) => {
      const style = {
        "--x": `${t.d[0]}%`, "--y": `${t.d[1]}%`, "--mx": `${t.m[0]}%`, "--my": `${t.m[1]}%`,
        "--dur": `${3.4 + (i % 3) * 0.7}s`, "--dl": `${-i * 0.9}s`,
      } as React.CSSProperties;
      const inner = (
        <div className="in">
          <div className="top">MI3 TOOLS</div>
          <div className="img"><img src={t.img} alt="" loading="lazy" /></div>
          <div className="meta"><b>{t.name}</b><span>{t.tag}</span></div>
        </div>
      );
      return t.internal ? (
        <Link key={t.name} to={t.href} className="fc" style={style} aria-label={`${t.name} 열기`}>{inner}</Link>
      ) : (
        <a key={t.name} href={t.href} className="fc" style={style} aria-label={`${t.name} 열기`}>{inner}</a>
      );
    })}
  </section>
);
