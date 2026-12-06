"use client";

import { useRef, type MouseEvent } from "react";

type Item = { href: string; label: string };

export function HomeNav({ items, className }: { items: Item[]; className: string }) {
  const frame = useRef(0);

  function go(event: MouseEvent<HTMLAnchorElement>, href: string) {
    const id = href.slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    const header = document.querySelector("header");
    const offset = (header?.getBoundingClientRect().height ?? 0) + 12;
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    cancelAnimationFrame(frame.current);
    if (reduce) {
      window.scrollTo(0, top);
    } else {
      const start = window.scrollY;
      const distance = top - start;
      const duration = Math.min(980, Math.max(520, Math.abs(distance) * 0.45));
      const began = performance.now();
      const step = (now: number) => {
        const progress = Math.min(1, (now - began) / duration);
        const eased = progress < 0.5 ? 2 * progress * progress : 1 - ((-2 * progress + 2) ** 2) / 2;
        window.scrollTo(0, start + distance * eased);
        if (progress < 1) frame.current = requestAnimationFrame(step);
      };
      frame.current = requestAnimationFrame(step);
    }
    history.pushState(null, "", href);
  }

  return (
    <nav className={className}>
      {items.map((item) => (
        <a key={item.href} href={item.href} className="shrink-0 hover:text-[#6e1228]" onClick={(event) => go(event, item.href)}>
          {item.label}
        </a>
      ))}
    </nav>
  );
}
