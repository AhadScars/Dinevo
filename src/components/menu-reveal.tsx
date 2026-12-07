"use client";

import { useEffect, useState } from "react";

export function MenuReveal({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setReady(true), reduce ? 0 : 700);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div data-menu={ready ? "ready" : "wait"}>
      <div className="loader fixed inset-0 z-10 flex flex-col items-center justify-center bg-paper px-6 text-center">
        <p className="font-display text-5xl text-ink">Dinevo</p>
        <p className="mt-3 text-sm text-muted">Opening the menu</p>
        <div className="mt-6 h-px w-28 overflow-hidden bg-line">
          <div className="h-px w-1/2 bg-[#2f6bff]" style={{ animation: "dinevo-load 0.9s ease-in-out infinite" }} />
        </div>
      </div>
      <div className="sheet">{children}</div>
      <noscript>
        <style>{`[data-menu="wait"] .sheet{display:block !important} .loader{display:none !important}`}</style>
      </noscript>
    </div>
  );
}
