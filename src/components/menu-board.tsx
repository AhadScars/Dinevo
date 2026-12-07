"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { BowlIcon, Spark } from "@/components/menu-icons";
import { formatRupee } from "@/lib/money";

type Portion = { label: string; pricePaise: number };

type Dish = {
  id: string;
  name: string;
  description: string | null;
  pricePaise: number;
  diet: "veg" | "nonveg";
  portions?: Portion[];
};

type Category = {
  id: string;
  name: string;
  image: string | null;
  items: Dish[];
};

function PricePill({ paise }: { paise: number }) {
  return (
    <p className="shrink-0 rounded-md bg-[#ffe56a] px-1.5 py-0.5 font-display text-sm font-bold text-[#7a1530] tabular-nums">
      {formatRupee(paise)}
    </p>
  );
}

function PortionPills({ portions, font }: { portions: Portion[]; font: "display" | "sans" }) {
  if (portions.length === 0) return null;
  const priceFont = font === "display" ? "font-display" : "font-sans";
  return (
    <ul className="mt-1.5 flex max-w-full flex-wrap gap-1.5">
      {portions.map((portion) => (
        <li
          key={portion.label}
          className="inline-flex max-w-full items-center gap-1 rounded-md bg-[#ffe56a] px-1.5 py-0.5 text-[#7a1530]"
        >
          <span className="text-[11px] font-semibold break-words">{portion.label}</span>
          <span className={`shrink-0 text-sm font-bold tabular-nums ${priceFont}`}>{formatRupee(portion.pricePaise)}</span>
        </li>
      ))}
    </ul>
  );
}

function categorySrc(image: string | null) {
  if (!image || !image.startsWith("/categories/")) return null;
  return image;
}

function MenuDiet({ diet }: { diet: "veg" | "nonveg" }) {
  const veg = diet === "veg";
  const color = veg ? "#1b7a3a" : "#c62828";
  return (
    <span
      className="mt-0.5 inline-grid h-3.5 w-3.5 shrink-0 place-items-center rounded-[3px] border bg-white"
      style={{ borderColor: color }}
      aria-label={veg ? "Veg" : "Non-veg"}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} />
    </span>
  );
}

export function MenuBoard({
  categories,
  header,
  footer,
}: {
  categories: Category[];
  header?: ReactNode;
  footer?: ReactNode;
}) {
  const [active, setActive] = useState(categories[0]?.id ?? "");
  const current = categories.find((category) => category.id === active) ?? categories[0];
  const listRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);

  function choose(id: string) {
    setActive(id);
  }

  useLayoutEffect(() => {
    if (listRef.current) listRef.current.scrollTop = 0;
    const nav = navRef.current;
    if (!nav) return;
    const button = nav.querySelector<HTMLButtonElement>(`[data-chip="${CSS.escape(active)}"]`);
    if (!button) return;
    const navBox = nav.getBoundingClientRect();
    const box = button.getBoundingClientRect();
    const pad = 16;
    let delta = 0;
    if (box.left < navBox.left + pad) delta = box.left - (navBox.left + pad);
    else if (box.right > navBox.right - pad) delta = box.right - (navBox.right - pad);
    if (Math.abs(delta) < 2) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    nav.scrollTo({ left: nav.scrollLeft + delta, behavior: reduce ? "auto" : "smooth" });
  }, [active]);

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-[#fff6e8]">
      <div className="shrink-0 bg-[#fff6e8]">
        {header}
        {categories.length > 1 ? (
          <nav
            ref={navRef}
            className="flex snap-x snap-proximity gap-4 overflow-x-auto px-4 pt-2 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            style={{ overflowAnchor: "none", overscrollBehaviorX: "contain", scrollPaddingInline: "16px" }}
          >
            {categories.map((category) => {
              const on = category.id === current?.id;
              const photo = categorySrc(category.image);
              return (
                <button
                  key={category.id}
                  type="button"
                  data-chip={category.id}
                  aria-pressed={on}
                  onPointerDown={(event) => {
                    if (event.pointerType === "mouse") event.preventDefault();
                  }}
                  onClick={() => choose(category.id)}
                  className="flex shrink-0 snap-start flex-col items-center gap-1.5 bg-transparent"
                >
                  <span
                    className={`block h-14 w-14 overflow-hidden rounded-full border-2 ${on ? "border-[#ffd54a]" : "border-white"}`}
                  >
                    {photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={photo} alt="" className="h-full w-full object-cover" />
                    ) : null}
                  </span>
                  <span className={`whitespace-nowrap text-center text-[13px] font-semibold leading-tight ${on ? "text-[#7a1530]" : "text-[#4a3428]"}`}>
                    {category.name}
                  </span>
                </button>
              );
            })}
          </nav>
        ) : null}
      </div>
      <div
        id="menu-dishes"
        ref={listRef}
        className="min-h-0 flex-1 overflow-y-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ overflowAnchor: "none", overscrollBehavior: "contain" }}
      >
        {categories.map((category) => (
          <section key={category.id} data-pane hidden={category.id !== current?.id} className="pt-2">
            <div className="flex items-end justify-between gap-3">
              <div>
                <h2 className="font-[family-name:var(--font-menu)] text-4xl leading-none text-[#7a1530]">{category.name}</h2>
                <div className="mt-1 h-1 w-16 rounded-full bg-[#ffd54a]" />
              </div>
              <span className="mb-1 flex items-center text-[#7a1530]">
                <Spark className="h-4 w-4 text-[#ffd54a]" />
                <BowlIcon />
              </span>
            </div>
            <ul className="mt-3 grid gap-3">
              {category.items.map((item) => (
                <li key={item.id} className="flex items-start gap-2.5 rounded-2xl bg-white px-3 py-2.5 shadow-[0_8px_18px_rgba(122,21,48,0.06)]">
                  <MenuDiet diet={item.diet} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-bold text-[#2c2118]">{item.name}</h3>
                      {(item.portions ?? []).length === 0 ? <PricePill paise={item.pricePaise} /> : null}
                    </div>
                    {item.description ? <p className="mt-0.5 text-xs leading-4 text-[#7a675c]">{item.description}</p> : null}
                    <PortionPills portions={item.portions ?? []} font="display" />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
        {footer}
      </div>
      <noscript>
        <style>{`[data-pane]{display:block !important}`}</style>
      </noscript>
    </div>
  );
}
