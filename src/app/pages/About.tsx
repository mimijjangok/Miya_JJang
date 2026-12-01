import React from 'react';
import { motion } from 'motion/react';
import { Mail, Instagram, Linkedin, Github, Download } from 'lucide-react';
import { HeroLineArt } from '../components/HeroLineArt';

// 메인 히어로와 같은 팔레트: 초록 글자 + 파스텔 바 + 라인 일러스트
const GREEN = '#4BA164';

const rise = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};
const barIn = {
  hidden: { opacity: 0, x: 30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};

export const About = () => {
  return (
    <div className="pt-28 md:pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
      {/* 작은 배너: 메인과 같은 글자 + 색 바 */}
      <motion.section initial="hidden" animate="show" transition={{ staggerChildren: 0.12 }} className="about-hero mb-14 md:mb-20">
        <h1 className="sr-only">About MI3 Lee — 20 years of design</h1>
        <div aria-hidden="true" className="hero-rows">
          <div className="hero-row">
            <motion.span variants={rise} className="hero-word" style={{ color: GREEN }}>20 YEARS</motion.span>
            <motion.div variants={barIn} className="hero-bar bg-[#D9E1B0] justify-around">
              <HeroLineArt name="glasses" className="h-[62%] self-center" delay={0.3} />
              <HeroLineArt name="vase" className="h-[136%]" delay={0.5} />
            </motion.div>
          </div>
          <div className="hero-row">
            <motion.span variants={rise} className="hero-word text-black">OF DESIGN.</motion.span>
            <motion.div variants={barIn} className="hero-bar bg-[#F5D4CD] justify-center">
              <HeroLineArt name="bag" className="h-[120%]" delay={0.7} />
            </motion.div>
            <motion.div variants={barIn} className="hero-bar bg-[#BDD4E6] justify-center">
              <HeroLineArt name="mug" className="h-[120%]" delay={0.9} />
            </motion.div>
          </div>
        </div>
      </motion.section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* 소개 */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }} className="lg:col-span-5">
          <h2 className="text-4xl md:text-5xl font-black uppercase mb-6 tracking-tight leading-[0.95]">
            DESIGN<br /><span style={{ color: GREEN }}>LEADERSHIP</span>
          </h2>
          <p className="text-lg md:text-xl text-black leading-relaxed mb-5 font-medium break-keep">
            20년의 세월 동안 웹과 앱의 진화 과정을 최전선에서 경험하며,
            단순한 디자인을 넘어 비즈니스 성공을 리딩하는 UXUI 전략가로 성장했습니다.
          </p>
          <p className="text-base md:text-lg text-black/60 leading-relaxed font-normal break-keep">
            수많은 대규모 프로젝트의 PM과 PL로서 팀의 방향성을 제시하고 리드해왔으며,
            이제는 AI 기술을 온·오프라인 디자인에 접목하여 더욱 지능적이고 입체적인
            사용자 경험을 설계하는 데 주력하고 있습니다.
          </p>
          <a
            href="/resume.pdf"
            download="Resume_2027_MI3_Lee.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 px-7 py-4 bg-black text-white hover:bg-[#4BA164] transition-colors font-black uppercase text-xs tracking-widest"
          >
            Download Resume <Download size={14} />
          </a>
        </motion.div>

        {/* 카드 3장: 메인 바 색 */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.8 }} className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <section className="bg-[#D9E1B0] p-6 md:p-7">
            <h3 className="font-black mb-4 uppercase text-xs tracking-[0.2em]" style={{ color: '#2F6B3F' }}>Experience</h3>
            <ul className="space-y-3 text-black text-sm font-medium break-keep">
              <li>2017 웹어워드 금융 부문 대상 · KB국민은행 웹/앱</li>
              <li>NH투자증권 나무증권 앱 UXUI·운영 리더</li>
              <li>신한금융투자 웹/앱 운영 PL</li>
              <li>하나은행 · 농협 · 삼성SDS · 현대카드 · POSCO DX 등 금융·공공·대기업 UIUX</li>
            </ul>
          </section>
          <section className="bg-[#BDD4E6] p-6 md:p-7">
            <h3 className="font-black mb-4 uppercase text-xs tracking-[0.2em] text-[#24466B]">Tool Stack</h3>
            <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-black/50 mb-2">Design</div>
            <p className="text-black text-sm font-medium leading-7 mb-4">Figma · Photoshop · Illustrator · ProtoPie · Zeplin · Sketch · Adobe XD</p>
            <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-black/50 mb-2">AI</div>
            <p className="text-black text-sm font-medium leading-7">Claude · Claude Code · ChatGPT · Cursor · Midjourney</p>
          </section>
          <section className="bg-[#F5D4CD] p-6 md:p-7 sm:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <h3 className="font-black mb-2 uppercase text-xs tracking-[0.2em] text-[#8A3B2C]">Contact & Social</h3>
              <p className="text-sm text-black/70 break-keep">프로젝트 의뢰와 협업 제안은 언제든 환영해요.</p>
            </div>
            <div className="flex gap-6">
              <motion.a whileHover={{ scale: 1.15 }} href="#" aria-label="메일" className="text-black hover:text-[#4BA164] transition-colors"><Mail size={22} /></motion.a>
              <motion.a whileHover={{ scale: 1.15 }} href="#" aria-label="인스타그램" className="text-black hover:text-[#4BA164] transition-colors"><Instagram size={22} /></motion.a>
              <motion.a whileHover={{ scale: 1.15 }} href="#" aria-label="링크드인" className="text-black hover:text-[#4BA164] transition-colors"><Linkedin size={22} /></motion.a>
              <motion.a whileHover={{ scale: 1.15 }} href="#" aria-label="깃허브" className="text-black hover:text-[#4BA164] transition-colors"><Github size={22} /></motion.a>
            </div>
          </section>
          <section className="bg-[#F6E4B4] p-6 md:p-7 sm:col-span-2 flex items-end justify-between gap-6 overflow-visible">
            <div>
              <h3 className="font-black mb-2 uppercase text-xs tracking-[0.2em] text-[#7A5A12]">Now</h3>
              <p className="text-base md:text-lg font-bold text-black break-keep">AI와 함께 캐릭터·브랜드·웹을 만드는 MODUVA 크리에이티브 스튜디오</p>
            </div>
            <HeroLineArt name="lamp" className="h-24 shrink-0" delay={1.1} />
          </section>
        </motion.div>
      </div>
    </div>
  );
};
