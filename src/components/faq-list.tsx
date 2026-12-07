import type { ReactNode } from "react";

export function FaqList({
  items,
  tone = "list",
}: {
  items: { question: string; answer: ReactNode }[];
  tone?: "list" | "cards";
}) {
  return (
    <div className={tone === "cards" ? "space-y-3" : "divide-y divide-[#f0d7a8] border-y border-[#f0d7a8]"}>
      {items.map((item) => (
        <details
          key={item.question}
          className={
            tone === "cards"
              ? "group rounded-2xl border border-[#f3e0b8] bg-white px-5 py-4 open:border-[#7a1530]"
              : "group py-4"
          }
        >
          <summary className="cursor-pointer list-none font-semibold text-[#7a1530] [&::-webkit-details-marker]:hidden">
            <span className="flex items-center justify-between gap-4">
              {item.question}
              <span className="inline-block text-xl leading-none transition-transform duration-300 ease-out group-open:rotate-45 motion-reduce:transition-none" aria-hidden>
                +
              </span>
            </span>
          </summary>
          <div className="faq-panel">
            <div>
              <div className="pt-3 text-sm leading-6 text-[#5c3a32]">{item.answer}</div>
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
