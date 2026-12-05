import { logoutAction } from "@/lib/actions/auth";
import { SideNav } from "./side-nav";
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
    <div className="min-h-full bg-[#fff1d2] md:grid md:grid-cols-[232px_1fr]">
      <aside className="bg-[#7a1530] text-white md:sticky md:top-0 md:flex md:h-screen md:flex-col">
        <div className="flex items-center justify-between gap-4 px-4 pt-4 md:block md:px-5 md:pt-6">
          <Wordmark light plain />
          <p className="mt-1 text-[11px] tracking-[0.16em] text-[#ffd54a] uppercase">{area}</p>
        </div>
        <svg viewBox="0 0 360 36" preserveAspectRatio="none" className="mt-3 h-7 w-full" aria-hidden>
          <path fill="#ffd54a" d="M0 8C90 0 270 0 360 8V22C270 14 90 14 0 22Z" />
        </svg>
        <div className="px-3 py-3 md:flex-1">
          <SideNav links={links} light />
        </div>
        {account ? (
          <div className="mx-3 mb-3 rounded-2xl bg-black/15 px-3 py-3">
            <p className="truncate text-sm font-semibold text-white">{account.name}</p>
            <p className="truncate text-sm text-[#ffe7c2]">{account.owner}</p>
            <p className="mt-2 truncate text-xs text-[#ffd54a]">@{account.username}</p>
            <p className="truncate text-xs text-[#ffe7c2]">
              {account.phone} · {account.city}
            </p>
          </div>
        ) : null}
        <form action={logoutAction} className="hidden px-3 pb-4 md:block">
          <button className="w-full rounded-full border border-[#ffd54a]/40 px-3 py-2 text-left text-sm text-[#ffe7a3] hover:bg-white/10">
            Logout
          </button>
        </form>
      </aside>
      <div className="flex min-h-full min-w-0 flex-col bg-[#fff1d2]">
        <div className="flex justify-end bg-[#7a1530] px-4 py-2 md:hidden">
          <form action={logoutAction}>
            <button className="text-sm text-[#ffd54a]">Logout</button>
          </form>
        </div>
        <main className={wide ? "w-full min-w-0 flex-1 px-4 py-6 md:px-8" : "mx-auto w-full min-w-0 max-w-6xl flex-1 px-4 py-8 md:px-8"}>{children}</main>
        <footer className="px-4 pb-8 text-xs text-[#8a6a62] md:px-8">Dinevo by DigiHub Solutions</footer>
      </div>
    </div>
  );
}
