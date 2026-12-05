"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function SideNav({ links, light = false }: { links: { href: string; label: string }[]; light?: boolean }) {
  const path = usePathname();

  return (
    <nav className="flex gap-1 overflow-x-auto md:flex-col">
      {links.map((link) => {
        const on = link.href === "/admin" || link.href === "/owner" ? path === link.href : path.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`shrink-0 rounded-full px-3 py-1.5 text-sm ${
              light
                ? on
                  ? "bg-[#ffd54a] font-semibold text-[#6e1228]"
                  : "text-[#ffe7c2] hover:bg-white/10 hover:text-white"
                : on
                  ? "bg-[#ffd54a] font-semibold text-[#6e1228]"
                  : "text-[#5c3a32] hover:bg-[#fff6e8]"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
