"use client";

import { useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { primaryButton, quietButton } from "@/components/ui";

type Item = { href: string; label: string };

function scrollToSection(href: string, frame: { current: number }) {
  const id = href.slice(1);
  const target = document.getElementById(id);
  if (!target) return;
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

export function HomeNav({ items, className }: { items: Item[]; className: string }) {
  const frame = useRef(0);

  function go(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (!document.getElementById(href.slice(1))) return;
    event.preventDefault();
    scrollToSection(href, frame);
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

export function PhoneMenu({
  items,
  startHref = "/register",
  startLabel = "Start free",
}: {
  items: Item[];
  startHref?: string;
  startLabel?: string;
}) {
  const frame = useRef(0);
  const [open, setOpen] = useState(false);

  function go(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (!document.getElementById(href.slice(1))) return;
    event.preventDefault();
    setOpen(false);
    window.setTimeout(() => scrollToSection(href, frame), 40);
  }

  return (
    <>
      <button
        type="button"
        className={`${quietButton} md:hidden`}
        aria-expanded={open}
        aria-controls="home-phone-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <nav
        id="home-phone-menu"
        aria-hidden={!open}
        className={`absolute inset-x-0 top-full z-30 border-b border-[#f0d7a8] bg-[#fff1d2] px-4 py-2 shadow-[0_16px_32px_rgba(122,21,48,0.08)] transition duration-200 md:hidden ${open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0"}`}
      >
        {items.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="block border-b border-[#f0d7a8] py-3 text-base font-medium text-[#7a1530]"
            onClick={(event) => go(event, item.href)}
          >
            {item.label}
          </a>
        ))}
        <div className="flex gap-2 py-3">
          <Link href="/login" className={`${quietButton} flex-1`} onClick={() => setOpen(false)}>
            Log in
          </Link>
          <Link href={startHref} className={`${primaryButton} flex-1`} onClick={() => setOpen(false)}>
            {startLabel}
          </Link>
        </div>
      </nav>
    </>
  );
}
