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
    <div className="min-h-full bg-[#f4f6fb] md:grid md:grid-cols-[248px_1fr]">
      <aside className="bg-[#0b1f44] text-white md:sticky md:top-0 md:flex md:h-screen md:flex-col">
        <MobileConsoleMenu area={area} links={links} account={account} logoutAction={logoutAction} />
        <div className="hidden md:flex md:h-full md:flex-col">
          <div className="px-5 pt-7 pb-5">
            <Wordmark href={area === "Restaurant" ? "/owner" : "/admin"} light plain />
            <p className="mt-3 text-[11px] tracking-[0.18em] text-[#8ea4d6] uppercase">{area}</p>
          </div>
          <div className="flex-1 px-3">
            <SideNav links={links} light />
          </div>
          {account ? (
            <div className="mx-3 mb-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-3">
              <p className="truncate text-sm font-semibold text-white">{account.name}</p>
              <p className="truncate text-sm text-[#c9d4e8]">{account.owner}</p>
              <p className="mt-2 truncate text-xs text-[#9eb6ff]">@{account.username}</p>
              <p className="truncate text-xs text-[#c9d4e8]">
                {account.phone} · {account.city}
              </p>
            </div>
          ) : null}
          <form action={logoutAction} className="px-3 pb-5">
            <button className="w-full rounded-xl px-3 py-2 text-left text-sm text-[#c5d2e8] hover:bg-white/10 hover:text-white">
              Logout
            </button>
          </form>
        </div>
      </aside>
      <div className="flex min-h-full min-w-0 flex-col">
        <main className={wide ? "w-full min-w-0 flex-1 px-4 py-6 md:px-8 md:py-8" : "mx-auto w-full min-w-0 max-w-6xl flex-1 px-4 py-8 md:px-8"}>{children}</main>
        <footer className="px-4 pb-8 text-[11px] tracking-wide text-[#8b98ab] md:px-8">Dinevo by Scanora Digital</footer>
      </div>
    </div>
  );
}
