"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Eczar } from "next/font/google";
import { formatRupee } from "@/lib/money";

const priceFace = Eczar({ subsets: ["latin", "devanagari"], weight: "600" });

export type PortionChoice = { label: string; pricePaise: number };

export function PortionPrice({
  name,
  pricePaise,
  portions,
  priceClassName = "",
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
      {list.length > 0 && selected ? (
        <ServingSizeMenu name={name} list={list} index={list[index] ? index : 0} onPick={setIndex} />
      ) : null}
      <p className={`${priceFace.className} shrink-0 rounded-lg bg-[#f6edd8] px-2.5 py-1 text-base font-semibold leading-none text-[#0e1e38] tabular-nums ${priceClassName}`}>
        {formatRupee(shown)}
      </p>
    </div>
  );
}

function ServingSizeMenu({
  name,
  list,
  index,
  onPick,
}: {
  name: string;
  list: PortionChoice[];
  index: number;
  onPick: (index: number) => void;
}) {
  const [open, setOpen] = useState(false);
  const [place, setPlace] = useState<{ top?: number; bottom?: number; right: number; maxHeight: number } | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const selected = list[index] ?? list[0];

  useEffect(() => {
    if (!open) return;
    function position() {
      const button = rootRef.current?.getBoundingClientRect();
      if (!button) return;
      const scroller = rootRef.current?.closest("#menu-dishes")?.getBoundingClientRect();
      const hidden = scroller ? button.bottom < scroller.top || button.top > scroller.bottom : false;
      if (hidden) {
        setOpen(false);
        return;
      }
      const spaceBelow = window.innerHeight - button.bottom;
      const spaceAbove = button.top;
      const up = spaceBelow < 210 && spaceAbove > spaceBelow;
      const room = Math.max(120, (up ? spaceAbove : spaceBelow) - 12);
      const right = Math.max(8, window.innerWidth - button.right);
      setPlace({
        top: up ? undefined : button.bottom + 4,
        bottom: up ? window.innerHeight - button.top + 4 : undefined,
        right,
        maxHeight: Math.min(280, room),
      });
    }
    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (rootRef.current?.contains(target) || menuRef.current?.contains(target)) return;
      setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    position();
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", position);
    window.addEventListener("scroll", position, true);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", position, true);
    };
  }, [open]);

  const menu =
    open && place
      ? createPortal(
          <div
            ref={menuRef}
            className="fixed z-50 w-max min-w-[11rem] max-w-[14rem] overflow-hidden rounded-xl border border-[#e5e7eb] bg-white shadow-[0_10px_24px_rgba(11,31,68,0.16)]"
            style={{ top: place.top, bottom: place.bottom, right: place.right, maxHeight: place.maxHeight }}
          >
            <p className="px-2.5 pt-2 pb-1 text-xs font-semibold text-[#0e1e38]">Choose Serving Size</p>
            <ul role="listbox" aria-label="Choose Serving Size" className="overflow-y-auto" style={{ maxHeight: place.maxHeight - 28 }}>
              {list.map((choice, choiceIndex) => {
                const on = choiceIndex === index;
                return (
                  <li key={`${choice.label}-${choiceIndex}`}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={on}
                      onClick={() => {
                        onPick(choiceIndex);
                        setOpen(false);
                      }}
                      className={`flex w-full items-center justify-between gap-3 px-2.5 py-2.5 text-left text-sm ${on ? "bg-[#fbf7ef] font-semibold" : "font-medium"}`}
                    >
                      <span className="min-w-0 truncate text-[#0e1e38]">{choice.label}</span>
                      <span className={`${priceFace.className} shrink-0 text-[15px] font-semibold text-[#0e1e38] tabular-nums`}>{formatRupee(choice.pricePaise)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>,
          document.body,
        )
      : null;

  return (
    <div ref={rootRef}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Choose serving size for ${name}`}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex max-w-[6.75rem] items-center gap-1 rounded-lg bg-[#f6edd8] py-1 pr-1.5 pl-2 text-[11px] font-semibold text-[#0e1e38]"
      >
        <span className="truncate">{selected?.label}</span>
        <svg viewBox="0 0 12 8" aria-hidden className="h-2 w-2.5 shrink-0 text-[#5b6b80]">
          <path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>
      {menu}
    </div>
  );
}
