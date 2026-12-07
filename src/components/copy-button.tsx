"use client";

import { useState } from "react";
import { quietButton } from "./ui";

export function CopyButton({ value, label = "Copy link" }: { value: string; label?: string }) {
  const [done, setDone] = useState(false);

  return (
    <button
      type="button"
      className={quietButton}
      onClick={async () => {
        await navigator.clipboard.writeText(value);
        setDone(true);
        window.setTimeout(() => setDone(false), 1500);
      }}
    >
      {done ? "Copied" : label}
    </button>
  );
}

export function PrintButton() {
  return (
    <button type="button" className={`${quietButton} no-print`} onClick={() => window.print()}>
      Print
    </button>
  );
}
