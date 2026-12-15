"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const crumbs: { test: (path: string) => boolean; parent: string; current: string }[] = [
  { test: (path) => path === "/owner", parent: "Dashboard", current: "Overview" },
  { test: (path) => path.startsWith("/owner/categories"), parent: "Dashboard", current: "Categories" },
  { test: (path) => path.startsWith("/owner/menu"), parent: "Dashboard", current: "Menu" },
  { test: (path) => path.startsWith("/owner/qr"), parent: "Dashboard", current: "QR code" },
  { test: (path) => path.startsWith("/owner/settings"), parent: "Dashboard", current: "Settings" },
  { test: (path) => path === "/admin", parent: "Admin", current: "Dashboard" },
  { test: (path) => path.startsWith("/admin/restaurants"), parent: "Admin", current: "Restaurants" },
  { test: (path) => path.startsWith("/admin/plans"), parent: "Admin", current: "Plans" },
  { test: (path) => path.startsWith("/admin/messages"), parent: "Admin", current: "Messages" },
];

export function ConsoleTopBar({
  dateLabel,
  accountName,
  accountHref,
}: {
  dateLabel: string;
  accountName?: string;
  accountHref?: string;
}) {
  const path = usePathname();
  const crumb = crumbs.find((item) => item.test(path)) ?? { parent: "Dinevo", current: "Dashboard" };
  const initial = accountName?.trim().slice(0, 1).toUpperCase() ?? "";

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e6ebf4] bg-white px-4 py-3 md:px-6">
      <p className="text-sm text-[#5b6b80]">
        {crumb.parent}
        <span className="px-2 text-[#c5d2ea]">/</span>
        <span className="font-medium text-[#0b1f44]">{crumb.current}</span>
      </p>
      <div className="flex items-center gap-3">
        <p className="text-sm text-[#5b6b80]">{dateLabel}</p>
        {accountName && accountHref ? (
          <Link
            href={accountHref}
            className="inline-flex items-center gap-2 rounded-full border border-[#e6ebf4] bg-white py-1 pr-3 pl-1 text-sm font-medium text-[#0b1f44] hover:border-[#c5d2ea]"
          >
            <span className="grid h-7 w-7 place-items-center rounded-full bg-[#0b1f44] text-xs font-semibold text-white">{initial}</span>
            {accountName}
          </Link>
        ) : null}
      </div>
    </div>
  );
}
