"use client";

import { useState } from "react";
import { formatRupee } from "@/lib/money";

export type PortionChoice = { label: string; pricePaise: number };

export function PortionPrice({
  name,
  pricePaise,
  portions,
  priceClassName = "font-display",
}: {
  name: string;
  pricePaise: number;
  portions?: PortionChoice[];
  priceClassName?: string;
}) {
  const list = portions ?? [];
  const [index, setIndex] = useState(0);
  const selected = list[index] ?? list[0];
  const shown = selected ? selected.pricePaise : pricePaise;

  return (
    <div className="flex shrink-0 items-center gap-1.5">
      {list.length > 0 ? (
        <label className="relative inline-flex w-[4.7rem] shrink-0 items-center">
          <span className="sr-only">{name} portion</span>
          <select
            value={String(Math.min(index, list.length - 1))}
            onChange={(event) => setIndex(Number(event.target.value))}
            className="w-full appearance-none truncate rounded-lg bg-[#efe6d4] py-1 pr-5 pl-2 text-[11px] font-semibold text-[#2c2118] outline-none"
          >
            {list.map((portion, optionIndex) => (
              <option key={`${portion.label}-${optionIndex}`} value={optionIndex}>
                {portion.label}
              </option>
            ))}
          </select>
          <svg viewBox="0 0 12 8" aria-hidden className="pointer-events-none absolute right-1.5 h-2 w-2.5 text-[#5c463c]">
            <path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </label>
      ) : null}
      <p className={`shrink-0 rounded-lg bg-[#ffe56a] px-2 py-1 text-sm font-bold text-[#7a1530] tabular-nums ${priceClassName}`}>
        {formatRupee(shown)}
      </p>
    </div>
  );
}
