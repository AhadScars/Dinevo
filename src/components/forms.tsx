"use client";

import { useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { useActionState } from "react";
import type { FormState } from "@/lib/form";
import { primaryButton } from "./ui";

export function ActionForm({
  action,
  children,
  className,
  onSuccess,
  id,
}: {
  action: (state: FormState, data: FormData) => Promise<FormState>;
  children: React.ReactNode;
  className?: string;
  onSuccess?: () => void;
  id?: string;
}) {
  const [state, formAction] = useActionState(action, {});
  const onSuccessRef = useRef(onSuccess);
  onSuccessRef.current = onSuccess;
  useEffect(() => {
    if (state.ok) onSuccessRef.current?.();
  }, [state]);
  return (
    <form id={id} action={formAction} className={className}>
      {children}
      {state.error ? (
        <p className="text-sm text-nonveg" role="alert">
          {state.error}
        </p>
      ) : null}
      {state.ok ? <p className="text-sm text-veg">{state.ok}</p> : null}
    </form>
  );
}

export function SubmitButton({
  children,
  variant = "primary",
  name,
  value,
  className = "",
  confirmText,
}: {
  children: React.ReactNode;
  variant?: "primary" | "quiet" | "danger";
  name?: string;
  value?: string;
  className?: string;
  confirmText?: string;
}) {
  const { pending } = useFormStatus();
  const variantClass =
    variant === "danger"
      ? "inline-flex items-center justify-center rounded-full border border-[#f0d0cc] bg-white px-3 py-1.5 text-sm font-medium text-nonveg disabled:opacity-60"
      : variant === "quiet"
        ? "inline-flex items-center justify-center rounded-full border border-[#2f6bff] bg-white px-3 py-1.5 text-sm font-medium text-[#0b1f44] hover:bg-[#f4f7ff] disabled:opacity-60"
        : primaryButton;
  return (
    <button
      type="submit"
      name={name}
      value={value}
      disabled={pending}
      className={`${variantClass} ${className}`}
      onClick={(event) => {
        if (confirmText && !window.confirm(confirmText)) event.preventDefault();
      }}
    >
      {pending ? "Please wait" : children}
    </button>
  );
}
