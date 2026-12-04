import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router";
import { ArrowLeft, ArrowUpRight, Lock } from "lucide-react";
import { MotionCanvas } from "../components/motion/MotionCanvas";
import { motion100, Motion100Item, MOTION100_CREDIT } from "../data/motion100";
import { categories } from "../data/projects";

// 클로드 모션그래픽 한글 프롬프트 100 중 10개를 직접 만든 결과
// 원문 링크는 비밀번호를 넣어야 열려요 (확인은 서버 /api/motion-src 에서, 맞으면 이 브라우저에 기억)
const SRC_KEY = "mi3lee-motion-src";
const savedSrc = () => { try { return localStorage.getItem(SRC_KEY) || ""; } catch { return ""; } };
let openGate: (() => void) | null = null;
const SourceGate = () => {
  const [show, setShow] = useState(false);
  const [pw, setPw] = useState("");
  const [msg, setMsg] = useState("");
  const [url, setUrl] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => { openGate = () => { setMsg(""); setPw(""); setUrl(""); setShow(true); }; return () => { openGate = null; }; }, []);
  if (!show) return null;
  const check = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pw) { setMsg("비밀번호를 입력해 주세요."); return; }
    setBusy(true); setMsg("");
    try {
      const r = await fetch("/api/motion-src", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ password: pw }) });
      const d = await r.json().catch(() => ({}));
      if (r.ok && d.url) { setUrl(d.url); try { localStorage.setItem(SRC_KEY, d.url); } catch {} }
      else if (d.error === "wrong_password") setMsg("비밀번호가 맞지 않아요.");
      else setMsg("지금은 확인할 수 없어요. 잠시 뒤 다시 해 주세요.");
    } catch { setMsg("인터넷 연결을 확인해 주세요."); }
    setBusy(false);
  };
  return (
    <div role="dialog" aria-modal="true" aria-label="원문 링크 비밀번호" className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 px-6" onClick={(e) => { if (e.target === e.currentTarget) setShow(false); }}>
      <div className="w-full max-w-sm bg-white p-6 border-2 border-black">
        {url ? (
          <>
            <p className="text-base font-bold mb-4">확인됐어요. 이 브라우저에서는 다음부터 바로 열려요.</p>
            <a href={url} target="_blank" rel="noopener noreferrer" onClick={() => setShow(false)} className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-black text-white font-bold">
              원문 열기 <ArrowUpRight size={16} />
            </a>
          </>
        ) : (
          <form onSubmit={check}>
            <label htmlFor="srcpw" className="block text-base font-bold mb-3">원문 링크 비밀번호</label>
            <input id="srcpw" type="password" autoFocus value={pw} onChange={(e) => setPw(e.target.value)} className="w-full border-2 border-black px-3 py-2.5 mb-2 outline-none focus:border-[#05D920]" />
            <p className="min-h-5 text-sm text-red-600 mb-3" aria-live="polite">{msg}</p>
            <div className="flex gap-2">
              <button type="button" onClick={() => setShow(false)} className="flex-1 px-4 py-3 border-2 border-zinc-300 font-bold">닫기</button>
              <button type="submit" disabled={busy} className="flex-1 px-4 py-3 bg-black text-white font-bold disabled:opacity-60">{busy ? "확인 중…" : "확인"}</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
const goSource = () => { const u = savedSrc(); if (u) window.open(u, "_blank", "noopener"); else openGate?.(); };

const Card = ({ p, index }: { p: Motion100Item; index: number }) => (
  <motion.article
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.6, delay: (index % 3) * 0.06 }}
    className="group flex flex-col"
  >
    <div className="relative">
      <MotionCanvas id={p.id} />
      <button type="button" onClick={goSource} className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/85 backdrop-blur text-black text-[10px] font-semibold hover:bg-white transition-colors">
        <Lock size={9} /> 원문 프롬프트
      </button>
    </div>
    <div className="pt-4">
      <div className="flex items-baseline gap-3 min-w-0">
        <span className="text-[10px] font-mono text-[#05D920] tracking-widest shrink-0">{p.no}</span>
        <h3 className="text-lg md:text-xl font-bold tracking-tight truncate">{p.title}</h3>
      </div>
      <p className="text-sm text-gray-500 leading-relaxed break-keep mt-1">{p.desc}</p>
      <p className="text-xs text-gray-400 mt-1 break-keep">넣은 이름 · {p.filled}</p>
    </div>
  </motion.article>
);

export const Motion100 = () => {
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
            <Link to="/motion-prompt" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 hover:text-[#05D920] transition-colors mb-6">
        <ArrowLeft size={12} /> Motion Prompt
      </Link>
      <div className="border-b-2 border-black pb-10 mb-10">
        <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#05D920] mb-4">Motion 100 · Pick 21</div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.9]">
            MOTION
            <br />
            100
          </h1>
          <div className="max-w-md">
            <p className="text-base md:text-lg text-zinc-500 leading-relaxed break-keep">
              「클로드 모션그래픽 한글 프롬프트 100」에서 21개를 골라 프롬프트대로 직접 만들어 본 결과예요. [이름] 칸은 포트폴리오에 있는 작업 이름으로 채웠어요.
            </p>
            <button
              type="button"
              onClick={goSource}
              className="mt-5 inline-flex items-center gap-2 px-5 py-3 border-2 border-black text-sm font-bold hover:bg-black hover:text-white transition-colors"
            >
              <Lock size={14} /> 원문 보러 가기 · {MOTION100_CREDIT}
            </button>
          </div>
        </div>
      </div>

      {/* 분류 탭 */}
      <div className="flex flex-wrap gap-2 mb-10">
        {categories.map((c) => (
          <Link key={c.slug} to={`/works/${c.slug}`} className="px-5 py-2.5 text-[13px] md:text-sm font-bold border transition-colors border-zinc-300 text-gray-600 hover:border-black hover:text-black">
            {c.category}
          </Link>
        ))}
        <Link to="/motion-prompt" className="px-5 py-2.5 text-[13px] md:text-sm font-bold border transition-colors border-zinc-300 text-gray-600 hover:border-black hover:text-black">
          모션 프롬프트
        </Link>
        <span className="px-5 py-2.5 text-[13px] md:text-sm font-bold border bg-black text-white border-black">모션 100</span>
      </div>

      <SourceGate />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12 items-start">
        {[...motion100].sort((a, b) => parseInt(a.no.slice(1)) - parseInt(b.no.slice(1))).map((p, i) => (
          <Card key={p.id} p={p} index={i} />
        ))}
      </div>
    </motion.div>
  );
};
