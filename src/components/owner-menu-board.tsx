"use client";

import { useState } from "react";
import { AddDishButton, EditDishButton } from "@/components/dish-dialog";
import { ActionForm, SubmitButton } from "@/components/forms";
import { Card, DietTag, quietButton } from "@/components/ui";
import { menuAction } from "@/lib/actions/owner";
import { formatRupee } from "@/lib/money";

type Dish = {
  id: string;
  categoryId: string;
  name: string;
  description: string | null;
  pricePaise: number;
  diet: "veg" | "nonveg";
  available: boolean;
};

type CategoryOption = { id: string; name: string; image: string | null };

const PAGE_SIZE = 5;

export function OwnerMenuBoard({
  categories,
  items,
  open,
}: {
  categories: CategoryOption[];
  items: Dish[];
  open: boolean;
}) {
  const [active, setActive] = useState(categories[0]?.id ?? "");
  const [page, setPage] = useState(0);
  const current = categories.find((category) => category.id === active) ?? categories[0];
  if (!current) return null;
  const dishes = items.filter((item) => item.categoryId === current.id);
  const pageCount = Math.max(1, Math.ceil(dishes.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount - 1);
  const start = safePage * PAGE_SIZE;
  const visible = dishes.slice(start, start + PAGE_SIZE);

  return (
    <div className="grid gap-4">
      {categories.length > 1 ? (
        <nav
          className="sticky top-0 z-10 flex flex-wrap justify-center gap-2 bg-[#fff1d2] py-2"
          style={{ overflowX: "clip", overflowAnchor: "none" }}
        >
          {categories.map((category) => {
            const on = category.id === current.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={on}
                onPointerDown={(event) => event.preventDefault()}
                onClick={() => {
                  setActive(category.id);
                  setPage(0);
                }}
                className={`rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap ${on ? "bg-[#ffd54a] text-[#6e1228]" : "bg-white text-[#4a3428]"}`}
              >
                {category.name}
              </button>
            );
          })}
        </nav>
      ) : null}
      <Card key={current.id} tone="menu" className="w-full">
        <div className="flex flex-col items-center gap-3 text-center">
          {current.image?.startsWith("/categories/") ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={current.image} alt="" className="h-16 w-16 rounded-full border-2 border-[#ffd54a] object-cover" />
          ) : null}
          <h2 className="text-lg font-semibold text-[#7a1530]">{current.name}</h2>
        </div>
        <ul className="mt-4 grid gap-2">
          {visible.map((item) => (
            <li key={item.id} className="w-full rounded-2xl bg-white px-4 py-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <DietTag diet={item.diet} />
                  <p className={`text-sm font-semibold ${item.available ? "text-[#2c2118]" : "text-muted line-through"}`}>{item.name}</p>
                </div>
                <p className="shrink-0 rounded-md bg-[#ffe56a] px-1.5 py-0.5 font-sans text-sm font-bold text-[#7a1530] tabular-nums">
                  {formatRupee(item.pricePaise)}
                </p>
              </div>
              {item.description ? <p className="mt-1 text-sm text-muted">{item.description}</p> : null}
              {open ? (
                <div className="mt-2 flex flex-wrap gap-2">
                  <EditDishButton item={item} categories={categories} />
                  <ActionForm action={menuAction}>
                    <input type="hidden" name="intent" value="move-item" />
                    <input type="hidden" name="id" value={item.id} />
                    <input type="hidden" name="direction" value="-1" />
                    <SubmitButton variant="quiet">Up</SubmitButton>
                  </ActionForm>
                  <ActionForm action={menuAction}>
                    <input type="hidden" name="intent" value="move-item" />
                    <input type="hidden" name="id" value={item.id} />
                    <input type="hidden" name="direction" value="1" />
                    <SubmitButton variant="quiet">Down</SubmitButton>
                  </ActionForm>
                  <ActionForm action={menuAction}>
                    <input type="hidden" name="intent" value="delete-item" />
                    <input type="hidden" name="id" value={item.id} />
                    <SubmitButton variant="danger">Remove</SubmitButton>
                  </ActionForm>
                </div>
              ) : null}
            </li>
          ))}
        </ul>
        {pageCount > 1 ? (
          <nav aria-label="Dish pages" className="mt-4 flex items-center justify-center gap-2">
            <button type="button" className={quietButton} disabled={safePage === 0} onClick={() => setPage(safePage - 1)}>
              Previous
            </button>
            <p className="min-w-24 text-center text-sm text-[#5c3a32]">
              {start + 1}–{start + visible.length} of {dishes.length}
            </p>
            <button
              type="button"
              className={quietButton}
              disabled={safePage >= pageCount - 1}
              onClick={() => setPage(safePage + 1)}
            >
              Next
            </button>
          </nav>
        ) : null}
        {open ? (
          <div className="mt-4 border-t border-line pt-4">
            <AddDishButton categoryId={current.id} categories={categories} />
          </div>
        ) : null}
      </Card>
    </div>
  );
}
