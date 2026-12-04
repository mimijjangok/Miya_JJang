import React from 'react';
import { motion } from 'motion/react';
import { Mail, Instagram, Linkedin, Github, Download, PenTool, Brush, MousePointerClick, Ruler, Gem, LayoutTemplate, Sparkles, MessageSquare, Code2, Palette } from 'lucide-react';

export const About = () => {
  return (
    <div className="pt-28 md:pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
      {/* 배너: 메인 색 한 가지로 단순하게 */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-16 md:mb-20 bg-[#EDFC9C] px-7 py-10 md:px-14 md:py-14 flex flex-col md:flex-row md:items-end justify-between gap-4"
      >
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] text-black">
          ABOUT<br /><span className="uppercase">MI3<span className="text-[#06DB44]">___</span>Lee</span>
        </h1>
        <p className="text-sm md:text-base font-bold text-black/70 tracking-[0.2em] uppercase">20 Years of Design</p>
      </motion.section>

      <div>
        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="space-y-12"
        >
          <div>
            <h1 className="text-5xl font-black uppercase mb-6 tracking-tight">
              DESIGN <span className="text-[#05D920]">LEADERSHIP</span>
            </h1>
            <p className="text-xl text-black leading-relaxed mb-6 font-medium max-w-4xl break-keep">
              20년의 세월 동안 웹과 앱의 진화 과정을 최전선에서 경험하며, 
              단순한 디자인을 넘어 비즈니스 성공을 리딩하는 UXUI 전략가로 성장했습니다.
            </p>
            <p className="text-lg text-black/60 leading-relaxed font-normal max-w-4xl break-keep">
              수많은 대규모 프로젝트의 PM과 PL로서 팀의 방향성을 제시하고 리드해왔으며, 
              이제는 AI 기술을 온·오프라인 디자인에 접목하여 더욱 지능적이고 입체적인 
              사용자 경험을 설계하는 데 주력하고 있습니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t-2 border-black pt-12">
            <div>
              <h3 className="text-[#05D920] font-bold mb-4 uppercase text-xs tracking-[0.2em]">Experience</h3>
              <ul className="space-y-3 text-black text-sm font-medium">
                <li>2017 웹어워드 금융 부문 대상 · KB국민은행</li>
                <li>NH투자증권 나무증권 앱 UXUI·운영 리더</li>
                <li>신한금융투자 웹/앱 운영 PL</li>
                <li>하나은행 · 농협 · 삼성SDS · 현대카드 등 금융·공공·대기업 UIUX</li>
              </ul>
            </div>
                        <div>
              <h3 className="text-black font-bold mb-4 uppercase text-xs tracking-[0.2em]">Tool Stack</h3>
              <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400 mb-2">Design</div>
              <ul className="space-y-3 text-black text-sm font-medium mb-6">
                <li className="flex items-center gap-2.5"><PenTool size={16} strokeWidth={1.75} className="shrink-0 text-black/70" aria-hidden="true" />Figma</li>
                <li className="flex items-center gap-2.5"><Brush size={16} strokeWidth={1.75} className="shrink-0 text-black/70" aria-hidden="true" />Photoshop · Illustrator</li>
                <li className="flex items-center gap-2.5"><MousePointerClick size={16} strokeWidth={1.75} className="shrink-0 text-black/70" aria-hidden="true" />ProtoPie</li>
                <li className="flex items-center gap-2.5"><Ruler size={16} strokeWidth={1.75} className="shrink-0 text-black/70" aria-hidden="true" />Zeplin</li>
                <li className="flex items-center gap-2.5"><Gem size={16} strokeWidth={1.75} className="shrink-0 text-black/70" aria-hidden="true" />Sketch</li>
                <li className="flex items-center gap-2.5"><LayoutTemplate size={16} strokeWidth={1.75} className="shrink-0 text-black/70" aria-hidden="true" />Adobe XD</li>
              </ul>
              <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#05D920] mb-2">AI</div>
              <ul className="space-y-3 text-black text-sm font-medium">
                <li className="flex items-center gap-2.5"><Sparkles size={16} strokeWidth={1.75} className="shrink-0 text-black/70" aria-hidden="true" />Claude · Claude Code</li>
                <li className="flex items-center gap-2.5"><MessageSquare size={16} strokeWidth={1.75} className="shrink-0 text-black/70" aria-hidden="true" />ChatGPT</li>
                <li className="flex items-center gap-2.5"><Code2 size={16} strokeWidth={1.75} className="shrink-0 text-black/70" aria-hidden="true" />Cursor (AI Code Editor)</li>
                <li className="flex items-center gap-2.5"><Palette size={16} strokeWidth={1.75} className="shrink-0 text-black/70" aria-hidden="true" />Midjourney</li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t-2 border-black pt-12">
            <div>
              <h3 className="text-[#05D920] font-bold mb-4 uppercase text-xs tracking-[0.2em]">Education</h3>
              <ul className="space-y-3 text-black text-sm font-medium">
                <li>Claude 과정 수료</li>
                <li>
                  챗GPT가 바꾸는 비즈니스 미래 수료
                  <span className="block text-xs text-black/50 font-normal mt-0.5">한국이러닝교육원 · 2025.04.01</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-black font-bold mb-4 uppercase text-xs tracking-[0.2em]">Certifications</h3>
              <ul className="space-y-3 text-black text-sm font-medium">
                <li>
                  Adobe ACS (Adobe Certified Specialist)
                  <span className="block text-xs text-black/50 font-normal mt-0.5">어도비시스템코리아 · ACS-131-31014</span>
                </li>
                <li>방과후교사 1급</li>
                <li>미술심리상담 2급</li>
                <li>아동미술상담 2급</li>
              </ul>
            </div>
          </div>

          <div className="pt-12 border-t-2 border-black flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div>
              <h3 className="text-black font-bold mb-6 uppercase text-xs tracking-[0.2em]">Contact & Social</h3>
              <div className="flex gap-8">
                <motion.a whileHover={{ scale: 1.2, color: '#05D920' }} href="#" className="relative text-black transition-colors after:absolute after:-inset-3 after:content-['']"><Mail size={20} /></motion.a>
                <motion.a whileHover={{ scale: 1.2, color: '#05D920' }} href="#" className="relative text-black transition-colors after:absolute after:-inset-3 after:content-['']"><Instagram size={20} /></motion.a>
                <motion.a whileHover={{ scale: 1.2, color: '#05D920' }} href="#" className="relative text-black transition-colors after:absolute after:-inset-3 after:content-['']"><Linkedin size={20} /></motion.a>
                <motion.a whileHover={{ scale: 1.2, color: '#05D920' }} href="#" className="relative text-black transition-colors after:absolute after:-inset-3 after:content-['']"><Github size={20} /></motion.a>
              </div>
            </div>

            <div className="flex flex-col items-start md:items-end gap-3">
              <div className="flex flex-wrap gap-3 md:justify-end">
              <a 
                href="/resume.pdf"
                download="Resume_2027_MI3_Lee.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-black text-white hover:bg-[#05D920] hover:text-black transition-all font-black uppercase text-xs tracking-widest"
              >
                Download Resume <Download size={14} />
              </a>
              <a
                href="/portfolio.pdf"
                download="Portfolio_2027_MI3_Lee.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 border-2 border-black text-black hover:bg-black hover:text-white transition-all font-black uppercase text-xs tracking-widest"
              >
                Download Portfolio <Download size={14} />
              </a>
              </div>
              <p className="text-[10px] font-bold text-black/30 tracking-[0.2em] uppercase">Last Update: Feb 2026</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
