"use client";

import { useState } from "react";
import { AddDishButton, EditDishButton } from "@/components/dish-dialog";
import { ActionForm, SubmitButton } from "@/components/forms";
import { PortionPrice } from "@/components/portion-price";
import { Card, DietTag, panelTitle } from "@/components/ui";
import { menuAction } from "@/lib/actions/owner";

type Portion = { label: string; pricePaise: number };

type Dish = {
  id: string;
  categoryId: string;
  name: string;
  description: string | null;
  pricePaise: number;
  diet: "veg" | "nonveg";
  available: boolean;
  portions?: Portion[];
};

type CategoryOption = { id: string; name: string; image: string | null };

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
  const current = categories.find((category) => category.id === active) ?? categories[0];
  if (!current) return null;
  const dishes = items.filter((item) => item.categoryId === current.id);

  return (
    <div className="grid gap-4">
      {categories.length > 1 ? (
        <nav
          className="sticky top-0 z-10 flex flex-wrap gap-2 bg-[#f4f6fb] py-2"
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
                onClick={() => setActive(category.id)}
                className={`rounded-md border px-3 py-1.5 text-sm font-medium whitespace-nowrap ${on ? "border-[#0b1f44] bg-[#0b1f44] text-white" : "border-[#e6ebf4] bg-white text-[#3d4d66] hover:border-[#c5d2ea]"}`}
              >
                {category.name}
              </button>
            );
          })}
        </nav>
      ) : null}
      <Card key={current.id} className="w-full">
        <div className="flex items-center gap-3">
          {current.image?.startsWith("/categories/") ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={current.image} alt="" className="h-10 w-10 rounded-lg border border-[#e6ebf4] object-cover" />
          ) : null}
          <div>
            <h2 className={panelTitle}>{current.name}</h2>
            <p className="text-xs text-[#5b6b80]">{dishes.length} dishes</p>
          </div>
        </div>
        <ul className="mt-4 divide-y divide-[#e6ebf4]">
          {dishes.map((item) => (
            <li key={item.id} className="w-full py-3">
              <div className="flex flex-nowrap items-center justify-between gap-2">
                <div className="flex min-w-0 flex-1 items-center gap-2">
                  <DietTag diet={item.diet} />
                  <p className={`min-w-0 text-sm font-semibold leading-tight ${item.available ? "text-[#0b1f44]" : "text-muted line-through"}`}>{item.name}</p>
                </div>
                <PortionPrice name={item.name} pricePaise={item.pricePaise} portions={item.portions} priceClassName="font-sans" />
              </div>
              {item.description ? <p className="mt-1 ps-[5.25rem] text-sm text-muted">{item.description}</p> : null}
              {open ? (
                <div className="mt-2 flex flex-nowrap items-center gap-1 [&_button]:!px-2 [&_button]:!py-1 [&_button]:!text-xs [&_button]:whitespace-nowrap [&_form]:shrink-0 sm:gap-2 sm:[&_button]:!px-3 sm:[&_button]:!py-1.5 sm:[&_button]:!text-sm">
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
        {open ? (
          <div className="mt-4 border-t border-line pt-4">
            <AddDishButton categoryId={current.id} categories={categories} />
          </div>
        ) : null}
      </Card>
    </div>
  );
}
