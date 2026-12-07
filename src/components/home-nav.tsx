"use client";

import { useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { primaryButton, quietButton } from "@/components/ui";

type Item = { href: string; label: string };

function isPageHash(href: string) {
  return href.startsWith("#") && Boolean(document.getElementById(href.slice(1)));
}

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

export function HomeNav({ items, className, tone = "paper" }: { items: Item[]; className: string; tone?: "paper" | "home" }) {
  const frame = useRef(0);
  const path = usePathname();

  function go(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (!isPageHash(href)) return;
    event.preventDefault();
    scrollToSection(href, frame);
  }

  return (
    <nav className={className}>
      {items.map((item) => {
        const current = path === item.href;
        return (
          <a
            key={item.href}
            href={item.href}
            aria-current={current ? "page" : undefined}
            className={`shrink-0 ${tone === "home" ? "hover:text-[#2f6bff]" : "hover:text-[#6e1228]"} ${current ? (tone === "home" ? "underline decoration-[#2f6bff] decoration-2 underline-offset-8" : "underline decoration-[#ffd54a] decoration-2 underline-offset-8") : ""}`}
            onClick={(event) => go(event, item.href)}
          >
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}

export function PhoneMenu({
  items,
  startHref = "/talk-to-us",
  startLabel = "Talk to us",
  until = "md",
  login = true,
  tone = "paper",
}: {
  items: Item[];
  startHref?: string;
  startLabel?: string;
  until?: "md" | "lg";
  login?: boolean;
  tone?: "paper" | "home";
}) {
  const frame = useRef(0);
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const hiddenFrom = until === "lg" ? "lg:hidden" : "md:hidden";
  const home = tone === "home";
  const menuButton = home
    ? "inline-flex items-center justify-center rounded-full border border-[#2f6bff] bg-white px-3 py-1.5 text-sm font-medium text-[#0b1f44]"
    : quietButton;
  const menuPanel = home
    ? "border-[#e5e7eb] bg-white text-[#0b1f44] shadow-[0_16px_32px_rgba(11,31,68,0.08)]"
    : "border-[#f0d7a8] bg-[#fff1d2] shadow-[0_16px_32px_rgba(122,21,48,0.08)]";
  const menuLink = home ? "border-[#e5e7eb] text-[#0b1f44]" : "border-[#f0d7a8] text-[#7a1530]";
  const menuCurrent = home ? "bg-[#f4f7ff]" : "bg-[#fff6e8]";
  const menuPrimary = home
    ? "inline-flex items-center justify-center rounded-full bg-[#2f6bff] px-4 py-2 text-sm font-semibold text-white"
    : primaryButton;

  function go(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (!isPageHash(href)) {
      setOpen(false);
      return;
    }
    event.preventDefault();
    setOpen(false);
    window.setTimeout(() => scrollToSection(href, frame), 40);
  }

  return (
    <>
      <button
        type="button"
        className={`${menuButton} ${hiddenFrom}`}
        aria-expanded={open}
        aria-controls="home-phone-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <nav
        id="home-phone-menu"
        aria-hidden={!open}
        className={`absolute inset-x-0 top-full z-30 max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b px-4 py-2 transition duration-200 ${menuPanel} ${hiddenFrom} ${open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0"}`}
      >
        {items.map((item) => (
          <a
            key={item.href}
            href={item.href}
            aria-current={path === item.href ? "page" : undefined}
            className={`-mx-4 block border-b px-4 py-3 text-base font-medium ${menuLink} ${path === item.href ? menuCurrent : ""}`}
            onClick={(event) => go(event, item.href)}
          >
            {item.label}
          </a>
        ))}
        <div className="flex gap-2 py-3">
          {login ? (
            <Link href="/login" className={`${quietButton} flex-1`} onClick={() => setOpen(false)}>
              Log in
            </Link>
          ) : null}
          <Link href={startHref} className={`${menuPrimary} flex-1`} onClick={() => setOpen(false)}>
            {startLabel}
          </Link>
        </div>
      </nav>
    </>
  );
}
