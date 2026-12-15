"use client";

import { useState } from "react";
import { ActionForm, SubmitButton } from "@/components/forms";
import { Field } from "@/components/ui";
import { menuAction } from "@/lib/actions/owner";

type CategoryRow = { id: string; name: string; image: string | null; items: number };

const tiny =
  "!rounded-lg !border-[#e6ebf4] !px-2.5 !py-1 !text-xs !font-medium hover:!border-[#c5d2ea]";

function Photo({ category }: { category: CategoryRow }) {
  if (category.image?.startsWith("/categories/")) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={category.image} alt="" className="h-11 w-11 shrink-0 rounded-lg object-cover" />
    );
  }
  return (
    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[#f4f6fb] text-sm font-semibold text-[#0b1f44]">
      {category.name.slice(0, 1)}
    </span>
  );
}

export function CategoryBoard({ categories, open }: { categories: CategoryRow[]; open: boolean }) {
  const [editing, setEditing] = useState<string | null>(null);

  if (categories.length === 0) {
    return <p className="text-sm text-[#5b6b80]">No categories yet. Choose a photo and save one.</p>;
  }

  return (
    <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {categories.map((category) => (
        <li key={category.id} className="rounded-xl border border-[#e6ebf4] bg-[#fbfcfe] p-3">
          <div className="flex items-center gap-3">
            <Photo category={category} />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[#0b1f44]">{category.name}</p>
              <p className="text-xs text-[#5b6b80]">
                {category.items} {category.items === 1 ? "item" : "items"}
              </p>
            </div>
          </div>
          {open ? (
            <div className="mt-3">
              {editing === category.id ? (
                <ActionForm action={menuAction} className="grid grid-cols-[1fr_auto] items-end gap-2">
                  <input type="hidden" name="intent" value="rename-category" />
                  <input type="hidden" name="id" value={category.id} />
                  <Field label="Name" name="name" defaultValue={category.name} />
                  <SubmitButton variant="quiet" className={tiny}>
                    Save
                  </SubmitButton>
                </ActionForm>
              ) : null}
              <div className="mt-2 flex flex-wrap gap-1.5">
                <button
                  type="button"
                  className="rounded-lg border border-[#e6ebf4] bg-white px-2.5 py-1 text-xs font-medium text-[#0b1f44] hover:border-[#c5d2ea]"
                  onClick={() => setEditing((current) => (current === category.id ? null : category.id))}
                >
                  {editing === category.id ? "Close" : "Edit"}
                </button>
                <ActionForm action={menuAction}>
                  <input type="hidden" name="intent" value="move-category" />
                  <input type="hidden" name="id" value={category.id} />
                  <input type="hidden" name="direction" value="-1" />
                  <SubmitButton variant="quiet" className={tiny}>
                    Up
                  </SubmitButton>
                </ActionForm>
                <ActionForm action={menuAction}>
                  <input type="hidden" name="intent" value="move-category" />
                  <input type="hidden" name="id" value={category.id} />
                  <input type="hidden" name="direction" value="1" />
                  <SubmitButton variant="quiet" className={tiny}>
                    Down
                  </SubmitButton>
                </ActionForm>
                <ActionForm action={menuAction}>
                  <input type="hidden" name="intent" value="delete-category" />
                  <input type="hidden" name="id" value={category.id} />
                  <SubmitButton variant="danger" className="!rounded-lg !px-2.5 !py-1 !text-xs">
                    Remove
                  </SubmitButton>
                </ActionForm>
              </div>
            </div>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
