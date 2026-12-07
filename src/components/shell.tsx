import { logoutAction } from "@/lib/actions/auth";
import { MobileConsoleMenu, SideNav } from "./side-nav";
import { Wordmark } from "./ui";

export function ConsoleShell({
  area,
  links,
  children,
  wide = false,
  account,
}: {
  area: string;
  links: { href: string; label: string }[];
  children: React.ReactNode;
  wide?: boolean;
  account?: { name: string; owner: string; username: string; phone: string; city: string };
}) {
  return (
    <div className="min-h-full bg-[#ffffff] md:grid md:grid-cols-[232px_1fr]">
      <aside className="bg-[#0b1f44] text-white md:sticky md:top-0 md:flex md:h-screen md:flex-col">
        <MobileConsoleMenu area={area} links={links} account={account} logoutAction={logoutAction} />
        <div className="hidden md:flex md:h-full md:flex-col">
          <div className="px-5 pt-6">
            <Wordmark href={area === "Restaurant" ? "/owner" : "/admin"} light plain />
            <p className="mt-1 text-[11px] tracking-[0.16em] text-[#9eb6ff] uppercase">{area}</p>
          </div>
          <svg viewBox="0 0 360 36" preserveAspectRatio="none" className="mt-3 h-7 w-full" aria-hidden>
            <path fill="#2f6bff" d="M0 8C90 0 270 0 360 8V22C270 14 90 14 0 22Z" />
          </svg>
          <div className="flex-1 px-3 py-3">
            <SideNav links={links} light />
          </div>
          {account ? (
            <div className="mx-3 mb-3 rounded-2xl bg-black/15 px-3 py-3">
              <p className="truncate text-sm font-semibold text-white">{account.name}</p>
              <p className="truncate text-sm text-[#c9d4e8]">{account.owner}</p>
              <p className="mt-2 truncate text-xs text-[#9eb6ff]">@{account.username}</p>
              <p className="truncate text-xs text-[#c9d4e8]">
                {account.phone} · {account.city}
              </p>
            </div>
          ) : null}
          <form action={logoutAction} className="px-3 pb-4">
            <button className="w-full rounded-full border border-[#2f6bff]/40 px-3 py-2 text-left text-sm text-[#d5e2f5] hover:bg-white/10">
              Logout
            </button>
          </form>
        </div>
      </aside>
      <div className="flex min-h-full min-w-0 flex-col bg-[#ffffff]">
        <main className={wide ? "w-full min-w-0 flex-1 px-4 py-6 md:px-8" : "mx-auto w-full min-w-0 max-w-6xl flex-1 px-4 py-8 md:px-8"}>{children}</main>
        <footer className="px-4 pb-8 text-xs text-[#5b6b80] md:px-8">Dinevo by Scanora Digital</footer>
      </div>
    </div>
  );
}
