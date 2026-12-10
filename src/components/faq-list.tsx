import type { ReactNode } from "react";

export function FaqList({
  items,
  tone = "list",
}: {
  items: { question: string; answer: ReactNode }[];
  tone?: "list" | "cards";
}) {
  return (
    <div className={tone === "cards" ? "space-y-3" : "divide-y divide-[#e5e7eb] border-y border-[#e5e7eb]"}>
      {items.map((item) => (
        <details
          key={item.question}
          className={
            tone === "cards"
              ? "faq-card card-lift group rounded-2xl border border-[#e5e7eb] bg-white px-5 py-4 shadow-[0_12px_32px_rgba(11,31,68,0.06)] open:border-[#2f6bff]"
              : "group py-4"
          }
        >
          <summary className={`cursor-pointer list-none font-semibold [&::-webkit-details-marker]:hidden ${tone === "cards" ? "text-[#0b1f44]" : "text-[#0b1f44]"}`}>
            <span className="flex items-center justify-between gap-4">
              {item.question}
              <span className={`inline-block text-xl leading-none transition duration-300 ease-out group-open:rotate-45 motion-reduce:transition-none ${tone === "cards" ? "text-[#5b6b80] group-open:text-[#2f6bff]" : ""}`} aria-hidden>
                +
              </span>
            </span>
          </summary>
          <div className="faq-panel">
            <div>
              <div className={`pt-3 text-sm leading-6 ${tone === "cards" ? "text-[#3d4d66]" : "text-[#3d4d66]"}`}>{item.answer}</div>
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
