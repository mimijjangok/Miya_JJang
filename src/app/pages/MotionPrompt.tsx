import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router";
import { ArrowLeft, Check, Copy } from "lucide-react";
import { MotionCanvas } from "../components/motion/MotionCanvas";
import { motionPrep, motionPrompts } from "../data/motionPrompts";
import { categories } from "../data/projects";
import { FloatingCards, type FloatItem } from "../components/FloatingCards";

// 맨 위 떠 있는 카드: 모션 12종 대표 장면 (누르면 아래 해당 프롬프트로 이동)
const POS: [number, number][] = [[4,10],[30,13],[56,9],[82,12],[15,41],[40,44],[64,40],[87,43],[4,71],[30,74],[56,70],[80,73]];
const MPOS: [number, number][] = [[3,3],[36,6],[69,2],[3,28],[36,30],[69,27],[3,52],[36,55],[69,51],[3,76],[36,79],[69,75]];
const motionCards: FloatItem[] = motionPrompts.slice(0, 12).map((p, i) => ({
  name: p.title, tag: p.no.replace("No.", ""), img: `/works/motion/m${String(i + 1).padStart(2, "0")}.jpg`,
  href: `#m-${p.no.replace("No.", "")}`, d: POS[i], m: MPOS[i],
}));

// 클로드 모션 프롬프트 12종: 프롬프트대로 만든 모션을 위에서 재생, 아래에 아주 작은 보기·복사
const PromptCard = ({ p, index }: { p: (typeof motionPrompts)[number]; index: number }) => {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(p.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setOpen(true);
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.06 }}
      id={`m-${p.no.replace("No.", "")}`}
      className="group flex flex-col scroll-mt-28"
    >
      <div className="relative">
        <MotionCanvas id={p.no} />
        <div
          className={`absolute top-3 right-3 flex items-center gap-1.5 transition-opacity duration-300 ${
            open || copied ? "opacity-100" : "opacity-100 md:opacity-0 md:group-hover:opacity-100 md:focus-within:opacity-100"
          }`}
        >
          <button
            onClick={() => setOpen((v) => !v)}
            className="relative after:absolute after:-inset-x-1 after:-inset-y-2.5 after:content-[''] px-2.5 py-1 rounded-full bg-black/60 backdrop-blur text-white text-[10px] font-semibold hover:bg-black transition-colors"
          >
            {open ? "접기" : "프롬프트"}
          </button>
          <button
            onClick={copy}
            className="relative after:absolute after:-inset-x-1 after:-inset-y-2.5 after:content-[''] inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/85 backdrop-blur text-black text-[10px] font-semibold hover:bg-white transition-colors"
          >
            {copied ? <Check size={10} /> : <Copy size={10} />}
            {copied ? "복사됨" : "복사"}
          </button>
        </div>
      </div>
      <div className="pt-4">
        <div className="flex items-baseline gap-3 min-w-0">
          <span className="text-[10px] font-mono text-[#05D920] tracking-widest shrink-0">{p.no}</span>
          <h3 className="text-lg md:text-xl font-bold tracking-tight truncate">{p.title}</h3>
        </div>
        <p className="text-sm text-gray-500 leading-relaxed break-keep mt-1">{p.subtitle}</p>
        {open && (
          <pre className="mt-3 p-4 bg-zinc-50 border border-zinc-200 text-[11px] leading-relaxed text-gray-600 whitespace-pre-wrap break-keep font-sans max-h-[360px] overflow-auto">
            {p.prompt}
          </pre>
        )}
      </div>
    </motion.article>
  );
};

export const MotionPrompt = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="pt-28 md:pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto text-black"
    >
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 hover:text-[#05D920] transition-colors mb-6"
      >
        <ArrowLeft size={12} /> Home
      </Link>

      {/* 제목 */}
      <div className="border-b-2 border-black pb-10 mb-12">
        <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#05D920] mb-4">
          Claude Motion Prompt · 12 Styles
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.9]">
            MOTION
            <br />
            PROMPT
          </h1>
          <p className="text-base md:text-lg text-zinc-500 max-w-md leading-relaxed break-keep">
            스타일별 프롬프트 12종과, 각 프롬프트대로 만든 모션입니다. 외부 AI 영상 서비스 없이 코드만으로 그렸어요. 프롬프트를 Claude Code에 붙여 넣으면 같은 모션을 mp4로 만들 수 있어요.
          </p>
        </div>
      </div>

      {/* 분류 탭 */}
      <div className="flex flex-wrap gap-2 mb-10 -mt-2">
        {categories.map((c) => (
          <Link
            key={c.slug}
            to={`/works/${c.slug}`}
            className="px-5 py-2.5 text-[13px] md:text-sm font-bold border transition-colors border-zinc-300 text-gray-600 hover:border-black hover:text-black"
          >
            {c.category}
          </Link>
        ))}
        <span className="px-5 py-2.5 text-[13px] md:text-sm font-bold border bg-black text-white border-black">모션 프롬프트</span>
        <Link to="/motion-100" className="px-5 py-2.5 text-[13px] md:text-sm font-bold border transition-colors border-zinc-300 text-gray-600 hover:border-black hover:text-black">
          모션 100
        </Link>
      </div>

      <FloatingCards items={motionCards} ariaLabel="모션 12종 미리 보기" topLabel="MOTION PROMPT" label="Claude Motion Prompt · 12" h={[700, 640]} w={[150, 100]} imgH={[112, 75]} />

      {/* 준비물 */}
      <div className="mb-16">
        <div className="bg-zinc-50 p-6 md:p-8">
          <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400 mb-4">준비물</div>
          <ul className="space-y-3">
            {motionPrep.map((t, i) => (
              <li key={t} className="grid grid-cols-[28px_1fr] gap-2 text-sm md:text-base">
                <span className="text-xs font-mono text-[#05D920] pt-1">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-medium break-keep">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 프롬프트 12종 */}
      <div className="flex items-center justify-between mb-6">
        <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Total {String(motionPrompts.length).padStart(2, "0")}</div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12 items-start">
        {motionPrompts.map((p, i) => (
          <PromptCard key={p.no} p={p} index={i} />
        ))}
      </div>
    </motion.div>
  );
};
