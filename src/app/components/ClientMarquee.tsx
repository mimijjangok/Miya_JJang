const clients = [
  "KB국민은행", "하나은행", "NH농협", "NH투자증권", "신한금융투자", "현대카드",
  "삼성SDS", "POSCO DX", "LG유플러스", "국가교육위원회", "롯데시네마", "올림푸스코리아", "지오이스트",
];

export const ClientMarquee = () => (
  <section aria-label="함께한 클라이언트" className="client-strip mb-40 border-y border-black py-8 overflow-hidden">
    <p className="sr-only">{clients.join(", ")}</p>
    <div className="client-flow flex w-max" aria-hidden="true">
      {[0, 1].map((k) => (
        <ul key={k} className="flex shrink-0 items-center">
          {clients.map((c) => (
            <li key={c} className="flex items-center text-black text-2xl md:text-4xl font-black tracking-tighter whitespace-nowrap">
              <span className="px-8 md:px-12">{c}</span>
              <span className="w-2 h-2 rounded-full bg-[#05D920]" />
            </li>
          ))}
        </ul>
      ))}
    </div>
  </section>
);
