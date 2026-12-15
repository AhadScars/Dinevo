import Link from "next/link";
import { logoutAction } from "@/lib/actions/auth";
import { formatConsoleDay, todayIST } from "@/lib/dates";
import type { RestaurantStatus } from "@/lib/status";
import { ConsoleTopBar } from "./console-topbar";
import { MobileConsoleMenu, SideNav, type ConsoleLink } from "./side-nav";
import { QrMark } from "./ui";

export function ConsoleShell({
  area,
  links,
  children,
  wide = false,
  account,
  kicker,
}: {
  area: string;
  links: ConsoleLink[];
  children: React.ReactNode;
  wide?: boolean;
  account?: { name: string; owner: string; username: string; phone: string; city: string; status?: RestaurantStatus };
  kicker?: string;
}) {
  const home = area === "Restaurant" ? "/owner" : "/admin";

  return (
    <div className="min-h-full bg-[#f5f7fb] md:grid md:grid-cols-[260px_1fr] print:block print:bg-white">
      <aside className="bg-[#0b1f44] text-white md:sticky md:top-0 md:flex md:h-screen md:flex-col print:hidden">
        <MobileConsoleMenu area={area} links={links} account={account} logoutAction={logoutAction} />
        <div className="hidden md:flex md:h-full md:flex-col">
          <div className="border-b border-white/10 px-5 py-5">
            <Link href={home} className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10">
                <QrMark className="h-6 w-6" light />
              </span>
              <span className="min-w-0">
                <span className="block text-lg leading-none font-semibold tracking-tight">Dinevo</span>
                <span className="mt-1 block text-[10px] tracking-[0.16em] text-[#9eb6ff] uppercase">Scanora Digital</span>
              </span>
            </Link>
            <p className="mt-4 text-[10px] font-medium tracking-[0.16em] text-[#8ea4d6] uppercase">{kicker ?? area}</p>
          </div>
          <div className="flex-1 px-3 py-4">
            <SideNav links={links} light />
          </div>
          {account ? (
            <div className="mx-3 mb-3 rounded-xl border border-white/10 bg-white/5 px-3 py-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[10px] font-medium tracking-[0.16em] text-[#8ea4d6] uppercase">Account</p>
                {account.status === "active" ? (
                  <span className="rounded-full bg-[#e7f6ec] px-2 py-0.5 text-[10px] font-semibold text-[#157a3a]">Active</span>
                ) : null}
              </div>
              <p className="mt-2 truncate text-sm font-semibold text-white">{account.name}</p>
              <p className="truncate text-xs text-[#c9d4e8]">{account.owner}</p>
              <p className="mt-2 truncate text-xs text-[#9eb6ff]">@{account.username}</p>
              <p className="truncate text-xs text-[#c9d4e8]">
                {account.phone} · {account.city}
              </p>
            </div>
          ) : null}
          <form action={logoutAction} className="px-3 pb-4">
            <button className="w-full rounded-lg border border-white/15 px-3 py-2 text-left text-sm text-[#d5e2f5] hover:bg-white/10">
              Logout
            </button>
          </form>
        </div>
      </aside>
      <div className="flex min-h-full min-w-0 flex-col">
        <ConsoleTopBar
          dateLabel={formatConsoleDay(todayIST())}
          accountName={account?.name}
          accountHref={account ? "/owner/settings" : undefined}
        />
        <main className={wide ? "w-full min-w-0 flex-1 px-4 py-5 md:px-6 md:py-6 print:p-0" : "mx-auto w-full min-w-0 max-w-6xl flex-1 px-4 py-6 md:px-6 print:max-w-none print:p-0"}>
          {children}
        </main>
      </div>
    </div>
  );
}
