// 빌더 조쉬 「클로드 모션그래픽 한글 프롬프트 100」에서 고른 10개를 직접 만들어 본 결과
// 원문 프롬프트는 비공개 폴더(/private/motion100.json, 관리 비밀번호 필요)에만 있어요.
export const MOTION100_URL = "https://tuemarz.notion.site/100-401137c926d5812fa1e8c56de870617b";
export const MOTION100_CREDIT = "빌더 조쉬 · 클로드 모션그래픽 한글 프롬프트 100";

export interface Motion100Item {
  id: string; // 캔버스 장면 키
  no: string; // 원문 번호
  title: string;
  desc: string; // 직접 쓴 짧은 설명
  filled: string; // [이름] 칸에 넣은 값
  prompt: string; // 원문 프롬프트
}

