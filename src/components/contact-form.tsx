"use client";

import { useActionState } from "react";
import { contactAction } from "@/lib/actions/contact";
import { SubmitButton } from "@/components/forms";

const field =
  "mt-1 w-full rounded-xl border border-[#e5e7eb] bg-[#f4f7ff] px-3 py-2.5 text-sm text-[#0b1f44] outline-none focus:border-[#2f6bff]";

export function ContactForm() {
  const [state, action] = useActionState(contactAction, {});

  if (state.ok) {
    return (
      <p className="mt-6 rounded-2xl bg-[#f4f7ff] px-4 py-4 text-sm leading-6 text-[#0b1f44]" role="status">
        {state.ok}
      </p>
    );
  }

  return (
    <form action={action} className="relative mt-6 grid gap-4">
      <div className="absolute -left-[9999px] h-0 overflow-hidden" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="block text-sm font-semibold text-[#0b1f44]">
        Name
        <input className={field} name="name" required autoComplete="name" maxLength={80} />
      </label>
      <label className="block text-sm font-semibold text-[#0b1f44]">
        Phone
        <input className={field} name="phone" type="tel" required autoComplete="tel" maxLength={20} />
      </label>
      <label className="block text-sm font-semibold text-[#0b1f44]">
        Message
        <textarea className={`${field} min-h-32`} name="message" required maxLength={1000} />
      </label>
      {state.error ? (
        <p className="text-sm text-[#c62828]" role="alert">
          {state.error}
        </p>
      ) : null}
      <SubmitButton className="w-fit">Send message</SubmitButton>
    </form>
  );
}
