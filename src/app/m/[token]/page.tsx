import type { Metadata } from "next";
import { Lobster } from "next/font/google";
import { MenuBoard } from "@/components/menu-board";
import { PhoneIcon, PinIcon, Spark } from "@/components/menu-icons";
import { MenuReveal } from "@/components/menu-reveal";
import { resolvePublicMenu } from "@/lib/db/repo";

const script = Lobster({ weight: "400", subsets: ["latin"], variable: "--font-menu" });

type Props = { params: Promise<{ token: string }> };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { token } = await props.params;
  const menu = await resolvePublicMenu(token);
  return {
    title: menu ? menu.restaurantName : "Menu",
    robots: { index: false, follow: false },
  };
}

export default async function PublicMenuPage(props: Props) {
  const { token } = await props.params;
  const menu = await resolvePublicMenu(token);

  return <MenuReveal>{menu ? <MenuSheet menu={menu} /> : <Unavailable />}</MenuReveal>;
}

function Unavailable() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 text-center">
      <p className="font-display text-5xl">Dinevo</p>
      <h1 className="mt-6 font-display text-xl">This menu is not available right now.</h1>
    </main>
  );
}

function MenuHeading({ menu }: { menu: NonNullable<Awaited<ReturnType<typeof resolvePublicMenu>>> }) {
  const parts = menu.restaurantName.trim().split(/\s+/);
  const lead = parts[0] ?? menu.restaurantName;
  const rest = parts.slice(1).join(" ");
  return (
    <div>
      <header className="relative bg-[#0e1e38] text-center text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/menu-header-left.png" alt="" className="pointer-events-none absolute top-8 left-0 h-24 w-auto" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/menu-header-right.png" alt="" className="pointer-events-none absolute top-8 right-0 h-24 w-auto" />
        <div className="relative z-10 px-14 pt-3 pb-1">
          <p className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-[11px] leading-4 text-[#f6edd8]">
            {menu.address ? (
              <span className="inline-flex items-center gap-1">
                <PinIcon />
                <span>{menu.address}</span>
              </span>
            ) : null}
            {menu.address && menu.phone ? <span aria-hidden>·</span> : null}
            {menu.phone ? (
              <span className="inline-flex items-center gap-1 font-semibold text-white">
                <span>{menu.phone}</span>
                <PhoneIcon />
              </span>
            ) : null}
          </p>
          {menu.gstNumber ? <p className="mt-0.5 text-[10px] leading-4 tracking-wide text-[#f0e2c0]">GSTIN: {menu.gstNumber}</p> : null}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/menu-header-cloche.png" alt="" className="mx-auto mt-2 h-9 w-auto" />
          <h1 className="mt-0.5 font-[family-name:var(--font-menu)] text-[1.85rem] leading-none text-white">
            {lead}
            {rest ? <span className="text-[#e4d2a4]"> {rest}</span> : null}
          </h1>
          <div className="mt-1 flex items-center justify-center gap-2 text-[10px] tracking-[0.22em] text-[#e4d2a4] uppercase">
            <span className="h-px w-6 bg-[#c6a36a]" />
            <span className="h-1 w-1 rotate-45 bg-[#c6a36a]" />
            Dinevo
            <span className="h-1 w-1 rotate-45 bg-[#c6a36a]" />
            <span className="h-px w-6 bg-[#c6a36a]" />
          </div>
        </div>
      </header>
      <svg viewBox="0 0 360 36" preserveAspectRatio="none" className="-mt-px block h-7 w-full" aria-hidden>
        <path fill="#0e1e38" d="M0 0H360V16C270 4 90 4 0 16Z" />
        <path fill="#c6a36a" d="M0 16C90 4 270 4 360 16V25C270 8 90 8 0 25Z" />
        <path fill="#fbf7ef" d="M0 25C90 8 270 8 360 25V36H0Z" />
      </svg>
      <div className="px-4 text-center">
        <div className="flex items-center justify-center gap-1.5 text-[#c6a36a]">
          <Spark className="h-4 w-4" />
          <p className="font-[family-name:var(--font-menu)] text-[1.65rem] leading-none text-[#0e1e38]">Our Menu</p>
          <Spark className="h-4 w-4" />
        </div>
        <div className="mt-0.5 flex items-center justify-center gap-2 text-xs font-semibold text-[#c6a36a]">
          <span className="h-px w-5 shrink-0 bg-[#c6a36a]" />
          <p className="whitespace-nowrap">Fresh. Tasty. Served hot.</p>
          <span className="h-px w-5 shrink-0 bg-[#c6a36a]" />
        </div>
        {menu.welcome ? <p className="mx-auto mt-3 max-w-xs text-xs leading-5 text-[#3d4d66]">{menu.welcome}</p> : null}
      </div>
    </div>
  );
}

function MenuNote() {
  return (
    <div className="px-4 pt-6 pb-5 text-center">
      <div className="mb-3 flex items-center justify-center gap-2 text-[#c6a36a]" aria-hidden>
        <span className="h-px w-8 bg-[#ead9b0]" />
        <span className="h-1.5 w-1.5 rotate-45 border border-[#c6a36a]" />
        <span className="h-px w-8 bg-[#ead9b0]" />
      </div>
      <p className="mx-auto inline-block max-w-full rounded-full border border-[#ead9b0] bg-white px-4 py-2 text-center text-sm leading-5 text-balance text-[#0e1e38]">
        Please tell your waiter what you would like.
      </p>
      <p className="mt-4 text-[11px] text-[#5b6b80]">Dinevo by Scanora Digital</p>
    </div>
  );
}

function MenuSheet({ menu }: { menu: NonNullable<Awaited<ReturnType<typeof resolvePublicMenu>>> }) {
  return (
    <main className="fixed inset-0 flex flex-col overflow-hidden bg-[#f3ead8]">
      <style>{`html,body{height:100%;overflow:hidden}`}</style>
      <div className="mx-auto flex min-h-0 w-full max-w-md flex-1 flex-col px-2.5 pt-1.5 pb-2">
        <article className={`${script.variable} flex min-h-0 flex-1 flex-col overflow-hidden rounded-[28px] bg-[#fbf7ef] shadow-[0_16px_40px_rgba(14,30,56,0.18)]`}>
          {menu.categories.length === 0 ? (
            <>
              <MenuHeading menu={menu} />
              <p className="px-5 py-10 text-center text-sm text-muted">No dishes are available right now.</p>
              <MenuNote />
            </>
          ) : (
            <MenuBoard
              categories={menu.categories}
              header={<MenuHeading menu={menu} />}
              footer={<MenuNote />}
            />
          )}
        </article>
      </div>
    </main>
  );
}
