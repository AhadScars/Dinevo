"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { RestaurantStatus } from "@/lib/status";
import { QrMark, Wordmark } from "./ui";

export type ConsoleLink = { href: string; label: string; badge?: string };

type Account = { name: string; owner: string; username: string; phone: string; city: string; status?: RestaurantStatus };

function isCurrent(path: string, href: string) {
  return href === "/admin" || href === "/owner" ? path === href : path.startsWith(href);
}

function NavIcon({ href }: { href: string }) {
  const common = "h-4 w-4 shrink-0";
  if (href.endsWith("/categories") || href.endsWith("/restaurants")) {
    return (
      <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="4" y="4" width="7" height="7" rx="1.5" />
        <rect x="13" y="4" width="7" height="7" rx="1.5" />
        <rect x="4" y="13" width="7" height="7" rx="1.5" />
        <rect x="13" y="13" width="7" height="7" rx="1.5" />
      </svg>
    );
  }
  if (href.endsWith("/menu") || href.endsWith("/plans")) {
    return (
      <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M8 6h12M8 12h12M8 18h12" />
        <path d="M4 6h.01M4 12h.01M4 18h.01" />
      </svg>
    );
  }
  if (href.endsWith("/qr")) return <QrMark className={common} light />;
  if (href.endsWith("/settings") || href.endsWith("/messages")) {
    return (
      <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z" />
    </svg>
  );
}

function linkClass(on: boolean, light: boolean) {
  if (!light) return on ? "bg-[#2f6bff] font-semibold text-white" : "text-[#3d4d66] hover:bg-[#f4f7ff]";
  return on ? "bg-[#17356b] font-medium text-white" : "text-[#c5d2e8] hover:bg-white/10 hover:text-white";
}

export function SideNav({ links, light = false }: { links: ConsoleLink[]; light?: boolean }) {
  const path = usePathname();

  return (
    <nav className="flex flex-col gap-1">
      {links.map((link) => {
        const on = isCurrent(path, link.href);
        return (
          <Link key={link.href} href={link.href} className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm ${linkClass(on, light)}`}>
            {light ? <NavIcon href={link.href} /> : null}
            <span className="min-w-0 flex-1 truncate">{link.label}</span>
            {link.badge ? (
              <span className={`rounded-full px-2 py-0.5 text-[11px] ${on ? "bg-white/15 text-white" : "bg-white/10 text-[#d5e2f5]"}`}>
                {link.badge}
              </span>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}

export function MobileConsoleMenu({
  area,
  links,
  account,
  logoutAction,
}: {
  area: string;
  links: ConsoleLink[];
  account?: Account;
  logoutAction: () => Promise<void>;
}) {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <div className="min-w-0">
          <Wordmark href={area === "Restaurant" ? "/owner" : "/admin"} light plain />
          <p className="mt-1 text-[11px] tracking-[0.16em] text-[#9eb6ff] uppercase">{area}</p>
        </div>
        <button
          type="button"
          className="shrink-0 rounded-lg border border-white/15 px-3 py-1.5 text-sm font-medium text-[#d5e2f5]"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <div className="border-t border-white/15 px-3 pt-2 pb-4">
          <nav className="grid">
            {links.map((link) => {
              const on = isCurrent(path, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-2 rounded-lg px-3 py-3 text-base ${linkClass(on, true)}`}
                >
                  <span className="flex-1">{link.label}</span>
                  {link.badge ? <span className="text-xs text-[#d5e2f5]">{link.badge}</span> : null}
                </Link>
              );
            })}
          </nav>
          {account ? (
            <div className="mt-3 rounded-lg border border-white/10 bg-white/5 px-3 py-3">
              <p className="truncate text-sm font-semibold text-white">{account.name}</p>
              <p className="truncate text-sm text-[#c9d4e8]">{account.owner}</p>
              <p className="mt-2 truncate text-xs text-[#9eb6ff]">@{account.username}</p>
              <p className="truncate text-xs text-[#c9d4e8]">
                {account.phone} · {account.city}
              </p>
            </div>
          ) : null}
          <form action={logoutAction} className="mt-3">
            <button className="w-full rounded-lg border border-white/15 px-3 py-2 text-left text-sm text-[#d5e2f5]">Logout</button>
          </form>
        </div>
      ) : null}
    </div>
  );
}
