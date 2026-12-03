import React from "react";
import { useLocation, useNavigate } from "react-router";

// 아이폰처럼 화면에 뒤로가기 버튼이 없는 환경을 위한 떠 있는 뒤로가기 버튼 (모바일·태블릿 화면에서만)
const parentOf = (p: string) => {
  const parts = p.replace(/\/+$/, "").split("/").filter(Boolean);
  if (parts.length <= 1) return "/";
  return "/" + parts.slice(0, -1).join("/");
};

export const MobileBack = () => {
  const { pathname, key } = useLocation();
  const nav = useNavigate();
  if (pathname === "/") return null;
  const back = () => (key !== "default" ? nav(-1) : nav(parentOf(pathname)));
  return (
    <button
      type="button"
      onClick={back}
      aria-label="뒤로 가기"
      className="lg:hidden fixed left-3 z-[70] w-11 h-11 rounded-full grid place-items-center text-white text-xl font-bold shadow-[0_4px_14px_rgba(0,0,0,.3)] active:scale-95 transition-transform"
      style={{ bottom: "max(14px, calc(env(safe-area-inset-bottom) + 8px))", background: "rgba(17,17,17,.82)", WebkitBackdropFilter: "blur(6px)", backdropFilter: "blur(6px)" }}
    >
      ←
    </button>
  );
};
