"use client";

import { useState, type ComponentProps } from "react";

export function SecretInput({ className = "", ...props }: ComponentProps<"input">) {
  const [show, setShow] = useState(false);

  return (
    <div className="relative">
      <input {...props} type={show ? "text" : "password"} className={`${className} pr-16`} />
      <button
        type="button"
        className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full px-2 py-1 text-xs font-semibold text-[#0b1f44]"
        aria-pressed={show}
        aria-label={show ? "Hide password" : "Show password"}
        onClick={() => setShow((value) => !value)}
      >
        {show ? "Hide" : "Show"}
      </button>
    </div>
  );
}
