import React from "react";
import { FloatingCards, type FloatItem } from "./FloatingCards";

// 직접 만든 도구들을 떠 있는 카드로 흩어 보여 주는 섹션 (Tools 페이지)
const TOOLS: FloatItem[] = [
  { name: "릴스 콘티 보드", tag: "무료", img: "/works/ai/reels-board-promo-poster.jpg", href: "/reels-board/", d: [6, 8], m: [5, 6] },
  { name: "ReelsLab", tag: "초대 전용", img: "/works/ai/reels-maker-promo-poster.jpg", href: "/contact", internal: true, d: [22, 50], m: [53, 10] },
  { name: "Mockup3D", tag: "무료", img: "/works/ai/mockup-main.jpg", href: "/mockup/", d: [40, 12], m: [29, 31] },
  { name: "MI3 PLAY", tag: "게임 11개", img: "/works/ai/play-promo-poster.jpg", href: "/play/", d: [57, 54], m: [5, 54] },
  { name: "미야 운세 타로", tag: "무료", img: "/taromiya/og.jpg", href: "/taromiya/", d: [73, 9], m: [53, 56] },
  { name: "Motion Prompt", tag: "모션 12", img: "/works/motion-banner.jpg", href: "/motion-prompt", internal: true, d: [84, 52], m: [29, 77] },
];

export const FloatingTools = () => <FloatingCards items={TOOLS} ariaLabel="도구 모아 보기" />;
