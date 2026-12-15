"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const crumbs: { test: (path: string) => boolean; parts: string[] }[] = [
  { test: (path) => path === "/owner", parts: ["Dashboard", "Overview"] },
  { test: (path) => path.startsWith("/owner/categories"), parts: ["Dashboard", "Categories"] },
  { test: (path) => path.startsWith("/owner/menu"), parts: ["Dashboard", "Menu"] },
  { test: (path) => path.startsWith("/owner/qr"), parts: ["Dashboard", "QR code"] },
  { test: (path) => path.startsWith("/owner/settings"), parts: ["Dashboard", "Settings", "Restaurant profile"] },
  { test: (path) => path === "/admin", parts: ["Admin", "Dashboard"] },
  { test: (path) => path.startsWith("/admin/restaurants"), parts: ["Admin", "Restaurants"] },
  { test: (path) => path.startsWith("/admin/plans"), parts: ["Admin", "Plans"] },
  { test: (path) => path.startsWith("/admin/messages"), parts: ["Admin", "Messages"] },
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
  const crumb = crumbs.find((item) => item.test(path)) ?? { parts: ["Dinevo", "Dashboard"] };
  const initial = accountName?.trim().slice(0, 1).toUpperCase() ?? "";

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e6ebf4] bg-white px-4 py-3 md:px-6 print:hidden">
      <p className="text-sm text-[#5b6b80]">
        {crumb.parts.map((part, index) => {
          const last = index === crumb.parts.length - 1;
          return (
            <span key={`${part}-${index}`}>
              {index > 0 ? <span className="px-2 text-[#c5d2ea]">/</span> : null}
              <span className={last ? "font-medium text-[#0b1f44]" : undefined}>{part}</span>
            </span>
          );
        })}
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
