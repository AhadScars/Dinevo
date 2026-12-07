"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ActionForm, SubmitButton } from "@/components/forms";
import { Field, TextArea, quietButton } from "@/components/ui";
import { menuAction } from "@/lib/actions/owner";
import { paiseToInput } from "@/lib/money";

type CategoryOption = { id: string; name: string };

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

export function EditDishButton({ item, categories }: { item: Dish; categories: CategoryOption[] }) {
  return (
    <DishDialog
      title="Edit dish"
      submitLabel="Save dish"
      trigger="Edit"
      intent="update-item"
      item={item}
      categories={categories}
    />
  );
}

export function AddDishButton({ categoryId, categories }: { categoryId: string; categories: CategoryOption[] }) {
  return (
    <DishDialog
      title="New dish"
      submitLabel="Add dish"
      trigger="Add dish"
      intent="add-item"
      categoryId={categoryId}
      categories={categories}
    />
  );
}

function DishDialog({
  title,
  submitLabel,
  trigger,
  intent,
  item,
  categoryId,
  categories,
}: {
  title: string;
  submitLabel: string;
  trigger: string;
  intent: "add-item" | "update-item";
  item?: Dish;
  categoryId?: string;
  categories: CategoryOption[];
}) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <button type="button" className={quietButton} onClick={() => setOpen(true)}>
        {trigger}
      </button>
      {open ? (
        <DishDialogPanel
          title={title}
          submitLabel={submitLabel}
          intent={intent}
          item={item}
          categoryId={categoryId ?? item?.categoryId ?? ""}
          categories={categories}
          onClose={close}
        />
      ) : null}
    </>
  );
}

function DishDialogPanel({
  title,
  submitLabel,
  intent,
  item,
  categoryId,
  categories,
  onClose,
}: {
  title: string;
  submitLabel: string;
  intent: "add-item" | "update-item";
  item?: Dish;
  categoryId: string;
  categories: CategoryOption[];
  onClose: () => void;
}) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const node = dialogRef.current;
    if (!node) return;
    if (!node.open) node.showModal();
    node.querySelector<HTMLInputElement>('input[name="name"]')?.focus();
    const onCancel = (event: Event) => {
      event.preventDefault();
      onClose();
    };
    node.addEventListener("cancel", onCancel);
    return () => {
      node.removeEventListener("cancel", onCancel);
      if (node.open) node.close();
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="m-auto max-h-[min(92vh,46rem)] w-[min(28rem,calc(100vw-2rem))] overflow-y-auto rounded-[28px] border border-[#f3e0b8] bg-[#fff6e8] p-5 shadow-[0_16px_40px_rgba(122,21,48,0.18)]"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <h2 id={titleId} className="font-sans text-2xl font-semibold text-[#7a1530]">
          {title}
        </h2>
        <button type="button" className={quietButton} onClick={onClose}>
          Close
        </button>
      </div>
      <ActionForm action={menuAction} className="mt-4 grid gap-3" onSuccess={onClose}>
        <input type="hidden" name="intent" value={intent} />
        {item ? <input type="hidden" name="id" value={item.id} /> : null}
        {intent === "add-item" ? <input type="hidden" name="categoryId" value={categoryId} /> : null}
        <Field label="Name" name="name" defaultValue={item?.name ?? ""} required autoFocus />
        <Field
          label="Price (₹)"
          name="price"
          defaultValue={item ? paiseToInput(item.pricePaise) : ""}
          required
          hint="Shown when every portion row is blank. For example 120 or 99.50."
        />
        <PortionRows portions={item?.portions ?? []} />
        <TextArea
          label="Description"
          name="description"
          defaultValue={item?.description ?? ""}
          hint="Optional. Up to 240 characters."
        />
        {intent === "update-item" ? (
          <label className="block text-sm">
            Category
            <select
              name="categoryId"
              defaultValue={item?.categoryId ?? categoryId}
              className="mt-1 w-full rounded-lg border border-line bg-card px-3 py-2.5"
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>
        ) : null}
        <DietChoice value={item?.diet ?? "veg"} />
        {intent === "update-item" ? (
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="available" value="1" defaultChecked={item?.available ?? true} />
            Show on the menu
          </label>
        ) : null}
        <SubmitButton>{submitLabel}</SubmitButton>
      </ActionForm>
    </dialog>
  );
}

const portionControl =
  "w-full rounded-lg border border-line bg-card px-3 py-2.5 text-[15px] text-ink outline-none focus:border-olive";

function PortionRows({ portions }: { portions: Portion[] }) {
  const examples = ["Full", "Half", "Quarter"];
  return (
    <fieldset className="grid gap-2">
      <legend className="text-sm">Portions</legend>
      <p className="text-xs text-muted">
        Optional. Type your own names. Full, Half, and Quarter are only examples. Leave a row blank to skip it.
      </p>
      {examples.map((example, index) => (
        <div key={example} className="grid grid-cols-[minmax(0,1fr)_7.5rem] gap-2">
          <input
            className={portionControl}
            name={`portionLabel${index}`}
            placeholder={example}
            defaultValue={portions[index]?.label ?? ""}
            maxLength={20}
            autoComplete="off"
            aria-label={`Portion ${index + 1} name`}
          />
          <input
            className={portionControl}
            name={`portionPrice${index}`}
            placeholder="Price"
            inputMode="decimal"
            defaultValue={portions[index] ? paiseToInput(portions[index].pricePaise) : ""}
            autoComplete="off"
            aria-label={`Portion ${index + 1} price`}
          />
        </div>
      ))}
    </fieldset>
  );
}

function DietChoice({ value }: { value: "veg" | "nonveg" }) {
  return (
    <fieldset className="flex gap-4 text-sm">
      <legend className="mb-1">Type</legend>
      <label className="inline-flex items-center gap-2">
        <input type="radio" name="diet" value="veg" defaultChecked={value === "veg"} /> Veg
      </label>
      <label className="inline-flex items-center gap-2">
        <input type="radio" name="diet" value="nonveg" defaultChecked={value === "nonveg"} /> Non-veg
      </label>
    </fieldset>
  );
}
