import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { getCategoryByTitle } from '../data/projects';
import { HairlineFigure } from './HairlineFigure';

interface Props {
  title: string;
  category: string;
  figure: string;
  label: string;
  index: number;
}

// 메인 포트폴리오 배너: 마우스에 반응하는 선 그림 + 제목. 누르면 그 분류의 작업 목록으로 이동합니다.
export const LineArtCard = ({ title, category, figure, label, index }: Props) => {
  const slug = getCategoryByTitle(title)?.slug;
  return (
    <Link to={slug ? `/works/${slug}` : '/works'} className="block group" aria-label={`${title} 상세 보기`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1, duration: 0.5 }}
        className="bg-white border border-black/10 group-hover:border-black transition-colors duration-500"
      >
        <HairlineFigure name={figure} label={label} className="px-2 pt-4" />
        <div className="flex items-end justify-between gap-4 p-8 pt-4 border-t border-black/10">
          <div>
            <span className="text-xs font-mono tracking-widest text-[#05D920] uppercase block mb-2">{category}</span>
            <h3 className="text-2xl font-black text-black tracking-tighter uppercase">{title}</h3>
          </div>
          <ArrowRight className="shrink-0 mb-1 group-hover:translate-x-1 transition-transform" />
        </div>
      </motion.div>
    </Link>
  );
};
