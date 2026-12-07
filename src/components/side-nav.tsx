"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Wordmark } from "./ui";

type LinkItem = { href: string; label: string };
type Account = { name: string; owner: string; username: string; phone: string; city: string };

function isCurrent(path: string, href: string) {
  return href === "/admin" || href === "/owner" ? path === href : path.startsWith(href);
}

export function SideNav({ links, light = false }: { links: LinkItem[]; light?: boolean }) {
  const path = usePathname();

  return (
    <nav className="flex flex-col gap-1">
      {links.map((link) => {
        const on = isCurrent(path, link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`rounded-full px-3 py-1.5 text-sm ${
              light
                ? on
                  ? "bg-[#2f6bff] font-semibold text-white"
                  : "text-[#c9d4e8] hover:bg-white/10 hover:text-white"
                : on
                  ? "bg-[#2f6bff] font-semibold text-white"
                  : "text-[#3d4d66] hover:bg-[#f4f7ff]"
            }`}
          >
            {link.label}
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
  links: LinkItem[];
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
          className="shrink-0 rounded-full border border-[#2f6bff]/50 px-3 py-1.5 text-sm font-medium text-[#9eb6ff]"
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
                  className={`rounded-2xl px-3 py-3 text-base ${on ? "bg-[#2f6bff] font-semibold text-white" : "text-[#c9d4e8]"}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          {account ? (
            <div className="mt-3 rounded-2xl bg-black/15 px-3 py-3">
              <p className="truncate text-sm font-semibold text-white">{account.name}</p>
              <p className="truncate text-sm text-[#c9d4e8]">{account.owner}</p>
              <p className="mt-2 truncate text-xs text-[#9eb6ff]">@{account.username}</p>
              <p className="truncate text-xs text-[#c9d4e8]">
                {account.phone} · {account.city}
              </p>
            </div>
          ) : null}
          <form action={logoutAction} className="mt-3">
            <button className="w-full rounded-full border border-[#2f6bff]/40 px-3 py-2 text-left text-sm text-[#d5e2f5]">Logout</button>
          </form>
        </div>
      ) : null}
    </div>
  );
}
