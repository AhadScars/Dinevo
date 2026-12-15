"use client";

import { useState } from "react";
import { AddDishButton, EditDishButton } from "@/components/dish-dialog";
import { ActionForm, SubmitButton } from "@/components/forms";
import { Card, DietTag, panelTitle } from "@/components/ui";
import { menuAction } from "@/lib/actions/owner";
import { formatRupee } from "@/lib/money";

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

type CategoryOption = { id: string; name: string };

const addButton =
  "inline-flex items-center justify-center rounded-full bg-[#2f6bff] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1f5bef]";
const tiny = "!rounded-lg !border-[#e6ebf4] !px-2.5 !py-1 !text-xs !font-medium hover:!border-[#c5d2ea]";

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
    <>
      {open ? (
        <Card className="w-full min-w-0">
          <h2 className={panelTitle}>New dish</h2>
          <p className="mt-3 text-sm text-[#5b6b80]">Choose the category, then add the dish. Name and price are required.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {categories.map((category) => {
              const on = category.id === current.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(category.id)}
                  className={`rounded-lg border px-3 py-1.5 text-sm ${on ? "border-[#2f6bff] bg-[#e8efff] font-semibold text-[#2f6bff]" : "border-[#e6ebf4] bg-white text-[#3d4d66] hover:border-[#c5d2ea]"}`}
                >
                  {category.name}
                </button>
              );
            })}
          </div>
          <div className="mt-4">
            <AddDishButton categoryId={current.id} categories={categories} triggerClassName={addButton} />
          </div>
        </Card>
      ) : null}

      <Card className="w-full min-w-0">
        <h2 className={panelTitle}>Saved dishes</h2>
        {!open ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {categories.map((category) => {
              const on = category.id === current.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(category.id)}
                  className={`rounded-lg border px-3 py-1.5 text-sm ${on ? "border-[#2f6bff] bg-[#e8efff] font-semibold text-[#2f6bff]" : "border-[#e6ebf4] bg-white text-[#3d4d66]"}`}
                >
                  {category.name}
                </button>
              );
            })}
          </div>
        ) : null}
        {dishes.length === 0 ? (
          <p className="mt-4 text-sm text-[#5b6b80]">No dishes in {current.name} yet.</p>
        ) : (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {dishes.map((item) => (
              <li key={item.id} className="rounded-xl border border-[#e6ebf4] bg-[#fbfcfe] p-3">
                <p className={`truncate text-sm font-semibold ${item.available ? "text-[#0b1f44]" : "text-[#5b6b80] line-through"}`}>
                  {item.name}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <span className="text-xs text-[#5b6b80]">{formatRupee(item.pricePaise)}</span>
                  <DietTag diet={item.diet} />
                </div>
                {open ? (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <EditDishButton
                      item={item}
                      categories={categories}
                      triggerClassName="inline-flex items-center rounded-lg border border-[#e6ebf4] bg-white px-2.5 py-1 text-xs font-medium text-[#0b1f44] hover:border-[#c5d2ea]"
                    />
                    <ActionForm action={menuAction}>
                      <input type="hidden" name="intent" value="move-item" />
                      <input type="hidden" name="id" value={item.id} />
                      <input type="hidden" name="direction" value="-1" />
                      <SubmitButton variant="quiet" className={tiny}>
                        Up
                      </SubmitButton>
                    </ActionForm>
                    <ActionForm action={menuAction}>
                      <input type="hidden" name="intent" value="move-item" />
                      <input type="hidden" name="id" value={item.id} />
                      <input type="hidden" name="direction" value="1" />
                      <SubmitButton variant="quiet" className={tiny}>
                        Down
                      </SubmitButton>
                    </ActionForm>
                    <ActionForm action={menuAction}>
                      <input type="hidden" name="intent" value="delete-item" />
                      <input type="hidden" name="id" value={item.id} />
                      <SubmitButton variant="danger" className="!rounded-lg !px-2.5 !py-1 !text-xs">
                        Remove
                      </SubmitButton>
                    </ActionForm>
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  );
}
