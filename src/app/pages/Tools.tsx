import React, { useEffect } from "react";
import { motion } from "motion/react";
import { Link } from "react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { works } from "../data/projects";
import { FloatingTools } from "../components/FloatingTools";

// 직접 만든 크리에이터 도구 모음 (릴스 콘티 보드 · 3D 목업 스튜디오)
const TOOL_SLUGS = ["reels-storyboard", "mockup-studio"];

export const Tools = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const tools = TOOL_SLUGS.map((s) => works.find((w) => w.slug === s)).filter(
    (w): w is (typeof works)[number] => !!w,
  );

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

      <div className="border-b-2 border-black pb-10 mb-12">
        <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#05D920] mb-4">
          Made by MI3___LEE · {tools.length} Tools
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.9]">
            CREATIVE
            <br />
            TOOLS
          </h1>
          <p className="text-base md:text-lg text-zinc-500 max-w-md leading-relaxed break-keep">
            릴스와 목업을 직접 만들 때 쓰려고 만든 도구들이에요. 설치 없이 브라우저에서 바로 쓸 수 있어요.
          </p>
        </div>
      </div>

      <FloatingTools />

      <div className="flex flex-col gap-16 md:gap-20">
        {tools.map((t, i) => (
          <motion.article
            key={t.slug}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-12 gap-6 md:gap-10 items-center"
          >
            <a
              href={t.cta?.url}
              target="_blank"
              rel="noopener"
              className={`md:col-span-7 block border-2 border-black overflow-hidden group ${i % 2 ? "md:order-2" : ""}`}
              aria-label={`${t.name} 열기`}
            >
              <img
                src={t.thumb}
                alt={t.hero?.alt || t.name}
                className="w-full aspect-[16/10] object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                loading="lazy"
              />
            </a>
            <div className="md:col-span-5">
              {t.icon && <img src={t.icon} alt="" className="w-14 h-14 rounded-2xl border border-zinc-200 mb-5" />}
              <h2 className="text-3xl md:text-4xl font-black tracking-tight leading-tight break-keep mb-4">
                {t.name.split(" · ")[0]}
              </h2>
              <p className="text-zinc-600 leading-relaxed break-keep mb-8">{t.desc}</p>
              <div className="flex flex-col sm:flex-row gap-3">
                {t.cta && (
                  <a
                    href={t.cta.url}
                    target="_blank"
                    rel="noopener"
                    className="px-8 py-4 bg-[#05D920] border-2 border-black font-bold flex items-center justify-center gap-3 hover:bg-black hover:text-white transition-colors"
                  >
                    바로 써보기 <ArrowUpRight size={18} />
                  </a>
                )}
                <Link
                  to={`/works/${t.category}/${t.slug}`}
                  className="px-8 py-4 border-2 border-black font-bold flex items-center justify-center gap-3 hover:bg-black hover:text-white transition-colors"
                >
                  작업 소개 보기 <ArrowRight size={18} />
                </Link>
              </div>
              {t.cta?.note && <p className="text-xs text-zinc-400 mt-4 break-keep">{t.cta.note}</p>}
            </div>
          </motion.article>
        ))}
      </div>
    </motion.div>
  );
};
