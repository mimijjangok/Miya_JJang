import React from "react";

// 메인 히어로용 라인 일러스트: 한 줄 선으로 그려지고, 살짝 어긋난 색 덩어리가 뒤에 깔려요 (모션 프롬프트 No.12 라인아트 결)
type Art = { vb: [number, number]; blobs: { cx: number; cy: number; r: number; c: string }[]; d: string[] };

const INK = "#1d1d1f";
const ARTS: Record<string, Art> = {
  vase: {
    vb: [100, 132],
    blobs: [
      { cx: 54, cy: 104, r: 21, c: "#38FA70" },
      { cx: 31, cy: 33, r: 12, c: "#FA4F38" },
      { cx: 73, cy: 22, r: 11, c: "#FABF38" },
    ],
    d: [
      "M40 130 C30 120 28 104 37 94 C41 89 43 85 43 79 L57 79 C57 85 59 89 63 94 C72 104 70 120 60 130 Z",
      "M33 104 C40 99 46 109 52 104 C58 99 63 108 68 104",
      "M48 79 C46 62 40 48 35 36",
      "M52 79 C55 58 63 42 69 30",
      "M50 79 C50 66 51 58 52 50",
      "M35 36 C26 34 24 24 31 21 C37 18 44 24 41 31 C39 36 33 35 33 31 C33 28 37 27 38 29",
      "M69 30 C76 31 82 25 79 19 C76 13 67 14 66 21 C65 26 70 28 72 25",
      "M52 50 C47 46 45 40 49 37 C52 35 55 39 53 43 M52 50 C57 47 61 42 58 38 C56 36 52 39 53 43",
    ],
  },
  glasses: {
    vb: [124, 52],
    blobs: [
      { cx: 36, cy: 30, r: 17, c: "#389DFA" },
      { cx: 92, cy: 26, r: 16, c: "#FA4F38" },
    ],
    d: [
      "M6 14 C30 10 94 10 118 14",
      "M14 16 C12 40 50 46 54 20",
      "M70 20 C74 46 112 40 110 16",
      "M54 20 C58 15 66 15 70 20",
    ],
  },
  mug: {
    vb: [110, 112],
    blobs: [{ cx: 44, cy: 74, r: 25, c: "#FA6138" }],
    d: [
      "M18 42 L18 94 C18 104 26 108 34 108 L62 108 C70 108 78 104 78 94 L78 42 Z",
      "M78 54 C98 54 98 86 78 86",
      "M36 32 C29 24 43 17 36 5",
      "M56 32 C49 24 63 17 56 5",
      "M30 66 C38 60 46 72 54 66 C60 61 64 66 66 68",
    ],
  },
  books: {
    vb: [128, 100],
    blobs: [
      { cx: 40, cy: 84, r: 18, c: "#FABF38" },
      { cx: 86, cy: 60, r: 16, c: "#38FA70" },
    ],
    d: [
      "M8 98 L118 98 L118 78 L8 78 Z",
      "M8 84 L118 84",
      "M20 78 L104 78 L104 58 L20 58 Z",
      "M92 58 L92 78",
      "M28 50 L104 38 L108 44 L32 56 Z",
      "M104 38 L118 36 L108 44",
    ],
  },
  bag: {
    vb: [112, 112],
    blobs: [{ cx: 62, cy: 76, r: 27, c: "#FA6738" }],
    d: [
      "M14 52 L98 52 L92 108 L20 108 Z",
      "M14 52 C32 78 80 78 98 52",
      "M34 52 C34 18 78 18 78 52",
      "M56 68 m-3.5 0 a3.5 3.5 0 1 0 7 0 a3.5 3.5 0 1 0 -7 0",
    ],
  },
  lamp: {
    vb: [92, 140],
    blobs: [{ cx: 50, cy: 38, r: 25, c: "#FABF38" }],
    d: [
      "M22 58 L70 58 L60 14 L32 14 Z",
      "M46 58 L46 126",
      "M28 138 L64 138 C64 131 57 126 46 126 C35 126 28 131 28 138 Z",
      "M62 58 L62 78 M62 80 m-2.5 0 a2.5 2.5 0 1 0 5 0 a2.5 2.5 0 1 0 -5 0",
    ],
  },
};

export const HeroLineArt = ({ name, className = "", delay = 0 }: { name: keyof typeof ARTS; className?: string; delay?: number }) => {
  const a = ARTS[name];
  return (
    <svg viewBox={`0 0 ${a.vb[0]} ${a.vb[1]}`} className={`hero-obj hero-line ${className}`} style={{ aspectRatio: `${a.vb[0]} / ${a.vb[1]}` }} aria-hidden="true">
      {a.blobs.map((b, i) => (
        <circle key={i} cx={b.cx} cy={b.cy} r={b.r} fill={b.c} className="hl-blob" style={{ animationDelay: `${delay + 0.9 + i * 0.12}s` }} />
      ))}
      {a.d.map((d, i) => (
        <path key={i} d={d} pathLength={1} fill="none" stroke={INK} strokeWidth={a.vb[1] / 46} strokeLinecap="round" strokeLinejoin="round" className="hl-path" style={{ animationDelay: `${delay + i * 0.14}s` }} />
      ))}
    </svg>
  );
};
