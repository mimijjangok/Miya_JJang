import React from "react";
import { Link } from "react-router";

// 없는 주소로 들어왔을 때 보여 주는 페이지 (막다른 화면 대신 갈 곳을 안내)
export const NotFound = ({ standalone = false }: { standalone?: boolean }) => (
  <section className={`px-6 md:px-12 max-w-[1600px] mx-auto w-full flex flex-col justify-center ${standalone ? "min-h-screen" : "min-h-[70vh] pt-32"} pb-24`}>
    <p className="text-[#05D920] font-mono text-sm tracking-widest mb-6">404 / PAGE NOT FOUND</p>
    <h1 className="text-[clamp(56px,12vw,180px)] font-black tracking-tighter leading-[0.95] mb-8 break-keep">없는 페이지예요</h1>
    <p className="text-zinc-500 text-lg md:text-xl mb-12 break-keep">주소가 바뀌었거나 잘못 입력됐을 수 있어요. 아래에서 다시 둘러보세요.</p>
    <div className="flex flex-wrap gap-3">
      <Link to="/" className="px-8 py-4 bg-black text-white font-bold hover:bg-[#05D920] hover:text-black transition-colors">홈으로</Link>
      <Link to="/works" className="px-8 py-4 border border-black font-bold hover:bg-black hover:text-white transition-colors">작업 보기</Link>
      <Link to="/contact" className="px-8 py-4 border border-zinc-300 text-zinc-600 font-bold hover:border-black hover:text-black transition-colors">문의하기</Link>
    </div>
  </section>
);
