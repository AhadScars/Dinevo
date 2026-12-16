"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { BasketIcon, Spark } from "@/components/menu-icons";
import { PortionPrice } from "@/components/portion-price";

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

function categorySrc(image: string | null) {
  if (!image || !image.startsWith("/categories/")) return null;
  return image;
}

function MenuDiet({ diet }: { diet: "veg" | "nonveg" }) {
  const veg = diet === "veg";
  const color = veg ? "#1b7a3a" : "#c62828";
  return (
    <span
      className="inline-grid h-3.5 w-3.5 shrink-0 place-items-center rounded-[3px] border bg-white"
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
  const [vegOnly, setVegOnly] = useState(false);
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

  useLayoutEffect(() => {
    if (listRef.current) listRef.current.scrollTop = 0;
  }, [vegOnly]);

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-[#fbf7ef]">
      <div className="shrink-0 bg-[#fbf7ef]">
        {header}
        <div className="flex justify-end px-4 -mt-3">
          <button
            type="button"
            aria-pressed={vegOnly}
            onClick={() => setVegOnly((value) => !value)}
            className={`inline-flex items-center gap-1.5 rounded-full border bg-white px-3 py-1 text-xs font-semibold text-[#0e1e38] ${vegOnly ? "border-[#1b7a3a]" : "border-[#ead9b0]"}`}
          >
            <span className={`h-2 w-2 rounded-full ${vegOnly ? "bg-[#1b7a3a]" : "bg-[#d9d3c7]"}`} />
            Veg Only
          </button>
        </div>
        {categories.length > 1 ? (
          <nav
            ref={navRef}
            className="flex snap-x snap-proximity gap-3 overflow-x-auto px-4 pt-1 pb-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
                    className={`block h-14 w-14 overflow-hidden rounded-full border-2 ${on ? "border-[#c6a36a]" : "border-[#ead9b0]"}`}
                  >
                    {photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={photo} alt="" className="h-full w-full object-cover" />
                    ) : null}
                  </span>
                  <span className={`whitespace-nowrap text-center text-xs font-semibold leading-tight ${on ? "text-[#0e1e38]" : "text-[#3d4d66]"}`}>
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
        {categories.map((category) => {
          const items = vegOnly ? category.items.filter((item) => item.diet === "veg") : category.items;
          return (
          <section key={category.id} data-pane hidden={category.id !== current?.id} className="pt-1">
            <div className="flex items-end justify-between gap-3">
              <div>
                <h2 className="font-[family-name:var(--font-menu)] text-3xl leading-none text-[#0e1e38]">{category.name}</h2>
                <div className="mt-1 h-1 w-16 rounded-full bg-[#c6a36a]" />
              </div>
              <span className="mb-1 flex items-center gap-1 text-[#c6a36a]">
                <Spark className="h-4 w-4" />
                <BasketIcon />
              </span>
            </div>
            {items.length === 0 ? (
              <p className="px-1 py-8 text-center text-sm text-[#5b6b80]">{vegOnly ? "No veg dishes in this category." : "No dishes in this category."}</p>
            ) : (
              <ul className="mt-2 grid gap-2.5">
                {items.map((item) => (
                  <li key={item.id} className="flex items-center justify-between gap-3 rounded-2xl bg-white px-3.5 py-3 shadow-[0_8px_18px_rgba(14,30,56,0.06)]">
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 text-[11px] font-medium text-[#5b6b80]">
                        <MenuDiet diet={item.diet} />
                        {item.diet === "veg" ? "Veg" : "Non-Veg"}
                      </p>
                      <h3 className="mt-1 text-[15px] font-bold leading-tight text-[#0e1e38]">{item.name}</h3>
                      {item.description ? <p className="mt-0.5 text-xs leading-4 text-[#5b6b80]">{item.description}</p> : null}
                    </div>
                    <PortionPrice name={item.name} pricePaise={item.pricePaise} portions={item.portions} />
                  </li>
                ))}
              </ul>
            )}
          </section>
          );
        })}
        {footer}
      </div>
      <noscript>
        <style>{`[data-pane]{display:block !important}`}</style>
      </noscript>
    </div>
  );
}
