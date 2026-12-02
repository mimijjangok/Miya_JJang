import React, { useEffect, useRef } from 'react';

// Hairline 선 그림을 페이지에 바로 띄우는 컴포넌트.
// 엔진(kernel.js): © 2026 Lucas Marques, MIT License — github.com/lucasmarkes/hairline
// 그림 파일은 public/hairline/<name>.js 에 있고, hairline({...}) 으로 자기 자신을 등록합니다.

declare global {
  interface Window {
    HL?: any;
    hairline?: (figure: any) => void;
    __hlFigures?: Record<string, any>;
  }
}

const scripts: Record<string, Promise<void>> = {};
function load(src: string) {
  if (!scripts[src]) {
    scripts[src] = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = () => resolve();
      s.onerror = () => { delete scripts[src]; reject(new Error('load failed: ' + src)); };
      document.head.appendChild(s);
    });
  }
  return scripts[src];
}

interface Props {
  name: string;
  label: string;
  className?: string;
  autoplay?: boolean; // 화면에 들어오면 보이지 않는 손이 그림을 한 바퀴씩 훑어요 (실제 손이 오면 비켜 줌)
}

export const HairlineFigure = ({ name, label, className, autoplay }: Props) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const readRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let handle: { destroy: () => void } | null = null;
    let svg: Element | null = null;
    let gone = false;
    let io: IntersectionObserver | null = null;
    let playing: { stop: () => void } | null = null;
    window.__hlFigures ??= {};
    window.hairline ??= (figure: any) => { window.__hlFigures![figure.name] = figure; };

    (async () => {
      try {
        await load('/hairline/kernel.js');
        await load(`/hairline/${name}.js`);
      } catch { return; }
      const fig = window.__hlFigures?.[name], HL = window.HL, stage = stageRef.current;
      if (gone || !fig || !HL || !stage) return;
      HL.inject(document);
      svg = HL.mk('svg', { viewBox: '0 0 400 320', 'aria-hidden': 'true' }, stage);
      const read = {
        set textContent(v: string) { if (readRef.current) readRef.current.textContent = v === 'rest' ? '' : v; },
        get textContent() { return readRef.current?.textContent ?? ''; },
      };
      handle = fig.mount({ stage, svg, read }, fig.range[1]);
      if (autoplay && 'IntersectionObserver' in window) {
        io = new IntersectionObserver(([e]) => {
          if (e.isIntersecting && !playing) playing = HL.tour(stage, fig.tour || HL.LAP);
          else if (!e.isIntersecting && playing) { playing.stop(); playing = null; }
        }, { threshold: 0.5 });
        io.observe(stage);
      }
    })();

    return () => {
      gone = true;
      io?.disconnect();
      playing?.stop();
      handle?.destroy();
      svg?.remove();
    };
  }, [name, autoplay]);

  return (
    <div className={`relative ${className ?? ''}`}>
      <div ref={stageRef} data-hairline={name} data-hairline-theme="light" role="img" aria-label={label} />
      <span ref={readRef} aria-hidden="true" className="absolute top-3 right-4 font-mono text-[11px] tracking-wide text-zinc-400 pointer-events-none" />
    </div>
  );
};
