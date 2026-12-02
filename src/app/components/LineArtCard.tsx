import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { HairlineFigure } from './HairlineFigure';

interface Props {
  title: string;
  category: string;
  figure: string;
  label: string;
  desc: string;
  count: number;
  to: string;
  index: number;
}

// 메인 포트폴리오 배너: 위쪽 선 그림은 눌러도 움직이기만 하고, 아래 제목 줄을 눌러야 작업 목록으로 이동해요.
export const LineArtCard = ({ title, category, figure, label, desc, count, to, index }: Props) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1, duration: 0.5 }}
    className="group h-full flex flex-col bg-white border border-black/10 hover:border-black transition-colors duration-500"
  >
    <div className="relative">
      <span className="absolute top-3 left-4 z-10 font-mono text-[11px] tracking-[0.2em] text-black/40 pointer-events-none">
        {String(index + 1).padStart(2, '0')}
      </span>
      <HairlineFigure name={figure} label={label} autoplay className="px-2 pt-6" />
    </div>
    <Link
      to={to}
      aria-label={`${title} 작업 ${count}개 보기`}
      className="group/link mt-auto flex items-end justify-between gap-4 p-8 pt-5 border-t border-black/10 hover:bg-black hover:text-white transition-colors duration-300"
    >
      <div>
        <span className="text-xs font-mono tracking-widest text-[#05D920] uppercase block mb-2">{category}</span>
        <h3 className="text-2xl font-black tracking-tighter uppercase">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed break-keep opacity-60">{desc}</p>
      </div>
      <span className="shrink-0 flex items-center gap-2 font-mono text-xs tracking-widest uppercase mb-1">
        {count} works
        <ArrowRight size={18} className="group-hover/link:translate-x-1 transition-transform" />
      </span>
    </Link>
  </motion.div>
);
