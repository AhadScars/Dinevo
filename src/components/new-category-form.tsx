"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useActionState } from "react";
import { SubmitButton } from "@/components/forms";
import { Field } from "@/components/ui";
import { menuAction } from "@/lib/actions/owner";
import { CATEGORY_PHOTOS } from "@/lib/category-photos";

export function NewCategoryForm() {
  const [state, formAction] = useActionState(menuAction, {});
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [preset, setPreset] = useState("");
  const [formKey, setFormKey] = useState(0);
  const kept = useRef({ name: "", image: "" });
  const scroller = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = scroller.current;
    if (!nav) return;
    const onWheel = (event: WheelEvent) => {
      if (nav.scrollWidth <= nav.clientWidth + 8) return;
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      nav.scrollLeft += event.deltaY;
      event.preventDefault();
    };
    nav.addEventListener("wheel", onWheel, { passive: false });
    return () => nav.removeEventListener("wheel", onWheel);
  }, [formKey]);

  useLayoutEffect(() => {
    if (state.ok) {
      kept.current = { name: "", image: "" };
      setName("");
      setImage("");
      setPreset("");
      setFormKey((key) => key + 1);
      return;
    }
    if (state.error) {
      setName(kept.current.name);
      setImage(kept.current.image);
      setFormKey((key) => key + 1);
    }
  }, [state]);

  function pick(photo: (typeof CATEGORY_PHOTOS)[number]) {
    setImage(photo.image);
    setName((current) => (!current.trim() || current === preset ? photo.name : current));
    setPreset(photo.name);
  }

  return (
    <form
      key={formKey}
      action={formAction}
      className="mt-4 grid min-w-0 grid-cols-1 gap-4"
      onSubmit={(event) => {
        const data = new FormData(event.currentTarget);
        kept.current = {
          name: String(data.get("name") ?? ""),
          image: String(data.get("image") ?? ""),
        };
      }}
    >
      <input type="hidden" name="intent" value="add-category" />
      <input type="hidden" name="image" value={image} />
      <div className="min-w-0">
        <p className="text-center text-sm font-semibold text-[#0b1f44]">Choose a photo</p>
        <nav
          ref={scroller}
          className="mt-3 flex min-w-0 snap-x snap-proximity gap-3 overflow-x-auto px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{ overflowAnchor: "none", overscrollBehaviorX: "contain", scrollPaddingInline: "8px" }}
        >
          {CATEGORY_PHOTOS.map((photo) => {
            const on = image === photo.image;
            return (
              <button
                key={photo.image}
                type="button"
                aria-pressed={on}
                onClick={() => pick(photo)}
                className="flex shrink-0 snap-start flex-col items-center gap-1 bg-transparent"
              >
                <span className={`block h-14 w-14 overflow-hidden rounded-full border-2 ${on ? "border-[#2f6bff]" : "border-white"}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo.image} alt="" className="h-full w-full object-cover" />
                </span>
                <span className={`whitespace-nowrap text-center text-[12px] font-semibold leading-tight ${on ? "text-[#0b1f44]" : "text-[#3d4d66]"}`}>
                  {photo.name}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
      <div className="grid items-end gap-3 sm:grid-cols-[1fr_auto]">
        <Field label="Name" name="name" required value={name} onChange={setName} />
        <SubmitButton>Save category</SubmitButton>
      </div>
      {state.error ? (
        <p className="text-sm text-nonveg" role="alert">
          {state.error}
        </p>
      ) : null}
      {state.ok ? <p className="text-sm text-veg">{state.ok}</p> : null}
    </form>
  );
}
