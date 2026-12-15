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

export function EditDishButton({
  item,
  categories,
  triggerClassName,
}: {
  item: Dish;
  categories: CategoryOption[];
  triggerClassName?: string;
}) {
  return (
    <DishDialog
      title="Edit dish"
      submitLabel="Save dish"
      trigger="Edit"
      triggerClassName={triggerClassName}
      intent="update-item"
      item={item}
      categories={categories}
    />
  );
}

export function AddDishButton({
  categoryId,
  categories,
  triggerClassName,
}: {
  categoryId: string;
  categories: CategoryOption[];
  triggerClassName?: string;
}) {
  return (
    <DishDialog
      title="New dish"
      submitLabel="Add dish"
      trigger="Add dish"
      triggerClassName={triggerClassName}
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
  triggerClassName,
  intent,
  item,
  categoryId,
  categories,
}: {
  title: string;
  submitLabel: string;
  trigger: string;
  triggerClassName?: string;
  intent: "add-item" | "update-item";
  item?: Dish;
  categoryId?: string;
  categories: CategoryOption[];
}) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <button type="button" className={triggerClassName ?? quietButton} onClick={() => setOpen(true)}>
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
      className="m-auto max-h-[min(92vh,46rem)] w-[min(28rem,calc(100vw-2rem))] overflow-y-auto rounded-[28px] border border-[#e5e7eb] bg-[#f4f7ff] p-5 shadow-[0_16px_40px_rgba(11,31,68,0.18)]"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <h2 id={titleId} className="font-display text-2xl text-[#0b1f44]">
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
          hint="Shown when no serving size is added. For example 120 or 99.50."
        />
        <ServingSizeRows portions={item?.portions ?? []} />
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

const servingControl =
  "w-full rounded-lg border border-line bg-card px-3 py-2.5 text-[15px] text-ink outline-none focus:border-olive";

const MAX_SERVING_SIZES = 20;

function ServingSizeRows({ portions }: { portions: Portion[] }) {
  const nextKey = useRef(portions.length);
  const [rows, setRows] = useState(() =>
    portions.map((portion, index) => ({
      key: `saved-${index}`,
      label: portion.label,
      price: paiseToInput(portion.pricePaise),
    })),
  );

  function update(key: string, patch: { label?: string; price?: string }) {
    setRows((current) => current.map((row) => (row.key === key ? { ...row, ...patch } : row)));
  }

  function add() {
    if (rows.length >= MAX_SERVING_SIZES) return;
    const key = `new-${nextKey.current}`;
    nextKey.current += 1;
    setRows((current) => [...current, { key, label: "", price: "" }]);
  }

  return (
    <fieldset className="grid gap-2">
      <legend className="text-sm font-semibold">Choose Serving Size</legend>
      <p className="text-xs text-muted">
        Optional. Add one only when this dish has more than one price. Each size needs a name and a price.
      </p>
      {rows.map((row, index) => (
        <div key={row.key} className="grid gap-2 rounded-2xl bg-white p-2">
          <input
            className={servingControl}
            name={`portionLabel${index}`}
            value={row.label}
            placeholder="Name"
            maxLength={20}
            autoComplete="off"
            aria-label={`Serving size ${index + 1} name`}
            onChange={(event) => update(row.key, { label: event.target.value })}
          />
          <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
            <input
              className={servingControl}
              name={`portionPrice${index}`}
              value={row.price}
              placeholder="Price"
              inputMode="decimal"
              autoComplete="off"
              aria-label={`Serving size ${index + 1} price`}
              onChange={(event) => update(row.key, { price: event.target.value })}
            />
            <button
              type="button"
              className={quietButton}
              aria-label={`Remove serving size ${index + 1}`}
              onClick={() => setRows((current) => current.filter((item) => item.key !== row.key))}
            >
              Remove
            </button>
          </div>
        </div>
      ))}
      {rows.length < MAX_SERVING_SIZES ? (
        <button type="button" className={`${quietButton} justify-self-start`} onClick={add}>
          Add serving size
        </button>
      ) : (
        <p className="text-xs text-muted">You can add up to 20 serving sizes.</p>
      )}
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
