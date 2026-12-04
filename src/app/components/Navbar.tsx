import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router';
import { categories } from '../data/projects';

// 모바일에서는 WORKS를 누르면 첫 번째 분류 페이지로 바로 이동
const useIsMobile = () => {
  const q = '(max-width: 767px)';
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const on = () => setM(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return m;
};

const linkCls = (active: boolean) =>
  `text-[12px] md:text-sm font-black tracking-[0.08em] md:tracking-[0.2em] transition-colors hover:text-[#05D920] ${active ? 'text-[#05D920]' : 'text-black'}`;

export const Navbar = () => {
  const isMobile = useIsMobile();
  const { pathname } = useLocation();
  const worksTo = isMobile && categories[0] ? `/works/${categories[0].slug}` : '/works';
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b-[1px] border-black/10">
      <div className="max-w-7xl mx-auto flex justify-between items-center gap-4 px-6 py-5 md:px-12 md:py-6">
      <NavLink to="/" className="shrink-0 text-xl md:text-2xl font-black tracking-tighter text-black uppercase">
      MI3<span className="text-[#05D920]">___</span>Lee
      </NavLink>
      <div className="flex gap-4 md:gap-12 items-center">
        <NavLink to="/" end className={({ isActive }) => linkCls(isActive)}>
          HOME
        </NavLink>
        <NavLink to={worksTo} className={() => linkCls(pathname.startsWith('/works'))}>
          WORKS
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => linkCls(isActive)}>
          ABOUT
        </NavLink>
      </div>
      </div>
    </nav>
  );
};
