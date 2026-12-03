import React from "react";
import { Link } from "react-router";

// 어두운 바탕 위에 카드를 흩어 띄워 보여 주는 섹션 (Tools·모션 프롬프트 공용)
export type FloatItem = {
  name: string; tag: string; img: string; href: string;
  internal?: boolean; // 사이트 안 페이지면 Link 사용
  d: [number, number]; // PC 위치 (left %, top %)
  m: [number, number]; // 모바일 위치
};

type Props = {
  items: FloatItem[];
  label?: string; topLabel?: string; ariaLabel: string;
  h?: [number, number];      // 섹션 높이 [PC, 모바일]
  w?: [number, number];      // 카드 너비 [PC, 모바일]
  imgH?: [number, number];   // 카드 이미지 높이 [PC, 모바일]
};

export const FloatingCards = ({ items, label = "Made by MI3___LEE", topLabel = "MI3 TOOLS", ariaLabel, h = [640, 760], w = [170, 120], imgH = [170, 116] }: Props) => (
  <section
    className="fcards relative mb-16 bg-[#05070b] overflow-hidden"
    aria-label={ariaLabel}
    style={{ "--h": `${h[0]}px`, "--mh": `${h[1]}px`, "--w": `${w[0]}px`, "--mw": `${w[1]}px`, "--ih": `${imgH[0]}px`, "--mih": `${imgH[1]}px` } as React.CSSProperties}
  >
    <style>{`
      .fcards{height:var(--h)}
      .fcards .fc{position:absolute;left:var(--x);top:var(--y);width:var(--w);animation:fcFloat var(--dur) ease-in-out var(--dl) infinite alternate;z-index:1}
      .fcards .fc:hover,.fcards .fc:focus-visible{z-index:5}
      .fcards .in{display:flex;flex-direction:column;gap:6px;padding:7px;background:#0e1116;border:1px solid rgba(255,255,255,.09);box-shadow:0 18px 40px rgba(0,0,0,.55);transition:transform .45s cubic-bezier(.2,.8,.2,1),border-color .3s}
      .fcards .fc:hover .in,.fcards .fc:focus-visible .in{transform:translateY(-10px) scale(1.07);border-color:#05D920}
      .fcards .top{font-size:8px;letter-spacing:.18em;color:rgba(255,255,255,.35);text-align:center}
      .fcards .img{height:var(--ih);overflow:hidden;background:#000}
      .fcards .img img{width:100%;height:100%;object-fit:cover;display:block}
      .fcards .meta{display:flex;justify-content:space-between;font-size:10px;color:rgba(255,255,255,.75)}
      .fcards .meta b{font-weight:700;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.fcards .meta span{flex-shrink:0;margin-left:4px;color:#05D920}
      @keyframes fcFloat{from{transform:translateY(0)}to{transform:translateY(-12px)}}
      @media (max-width:767px){.fcards{height:var(--mh)}.fcards .madeby{display:none}.fcards .fc{left:var(--mx);top:var(--my);width:var(--mw)}.fcards .img{height:var(--mih)}.fcards .meta{font-size:9px}.fcards .top{font-size:7px}}
      @media (prefers-reduced-motion:reduce){.fcards .fc{animation:none}.fcards .in{transition:none}}
    `}</style>
    <p className="madeby absolute left-0 right-0 top-6 text-center text-xs tracking-[0.3em] text-white/40 uppercase">{label}</p>
    {items.map((t, i) => {
      const style = {
        "--x": `${t.d[0]}%`, "--y": `${t.d[1]}%`, "--mx": `${t.m[0]}%`, "--my": `${t.m[1]}%`,
        "--dur": `${3.4 + (i % 3) * 0.7}s`, "--dl": `${-i * 0.9}s`,
      } as React.CSSProperties;
      const inner = (
        <div className="in">
          <div className="top">{topLabel}</div>
          <div className="img"><img src={t.img} alt="" loading="lazy" /></div>
          <div className="meta"><b>{t.name}</b><span>{t.tag}</span></div>
        </div>
      );
      return t.internal ? (
        <Link key={t.name} to={t.href} className="fc" style={style} aria-label={`${t.name} 열기`}>{inner}</Link>
      ) : (
        <a key={t.name} href={t.href} className="fc" style={style} aria-label={`${t.name} 보기`}>{inner}</a>
      );
    })}
  </section>
);
