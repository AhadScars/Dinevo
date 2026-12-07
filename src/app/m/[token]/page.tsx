import type { Metadata } from "next";
import { Lobster } from "next/font/google";
import { MenuBoard } from "@/components/menu-board";
import { BowlIcon, BurgerIcon, ClocheIcon, FriesIcon, PhoneIcon, PinIcon, PizzaIcon, Spark } from "@/components/menu-icons";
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
      <h1 className="mt-6 text-xl">This menu is not available right now.</h1>
    </main>
  );
}

function MenuHeading({ menu }: { menu: NonNullable<Awaited<ReturnType<typeof resolvePublicMenu>>> }) {
  const parts = menu.restaurantName.trim().split(/\s+/);
  const lead = parts[0] ?? menu.restaurantName;
  const rest = parts.slice(1).join(" ");
  return (
    <div>
      <header className="relative bg-[#7a1530] text-center text-white">
        <div className="pointer-events-none absolute inset-y-1 left-0 flex w-9 flex-col items-center justify-between py-1 text-[#ff8f86]">
          <BurgerIcon className="h-7 w-7 -rotate-12" />
          <FriesIcon className="h-6 w-6 rotate-6 text-[#ffb199]" />
        </div>
        <div className="pointer-events-none absolute inset-y-1 right-0 flex w-9 flex-col items-center justify-between py-1 text-[#ff8f86]">
          <PizzaIcon className="h-7 w-7 rotate-12" />
          <BowlIcon className="h-6 w-6 -rotate-6 text-[#ffb199]" />
        </div>
        <div className="relative z-10 px-10 pt-2 pb-1">
          <div className="flex flex-col items-center gap-0.5">
            {menu.address ? (
              <p className="flex items-center justify-center gap-1 text-xs leading-4 text-[#ffe7a3]">
                <PinIcon />
                <span>{menu.address}</span>
              </p>
            ) : null}
            <p className="flex items-center justify-center gap-1 text-xs leading-4 font-semibold text-white">
              <PhoneIcon />
              <span>{menu.phone}</span>
            </p>
            {menu.gstNumber ? <p className="text-[11px] leading-4 tracking-wide text-[#ffd0d8]">GSTIN {menu.gstNumber}</p> : null}
          </div>
          <div className="mt-1 flex items-center justify-center gap-1.5 text-[#ffd54a]">
            <Spark className="h-4 w-4" />
            <ClocheIcon className="h-5 w-5" />
            <Spark className="h-4 w-4" />
          </div>
          <h1 className="mt-0.5 font-[family-name:var(--font-menu)] text-[1.85rem] leading-none">
            <span className="text-white">{lead}</span>
            {rest ? <span className="text-[#ffd54a]"> {rest}</span> : null}
          </h1>
          <div className="mt-1 flex items-center justify-center gap-2 text-[10px] tracking-[0.22em] text-[#ffd54a] uppercase">
            <span className="h-px w-6 bg-[#ffd54a]" />
            Dinevo
            <span className="h-px w-6 bg-[#ffd54a]" />
          </div>
        </div>
      </header>
      <svg viewBox="0 0 360 40" preserveAspectRatio="none" className="-mt-px block h-8 w-full" aria-hidden>
        <path fill="#7a1530" d="M0 0H360V16C270 4 90 4 0 16Z" />
        <path fill="#ffd54a" d="M0 16C90 4 270 4 360 16V28C270 16 90 16 0 28Z" />
        <path fill="#fff6e8" d="M0 28C90 16 270 16 360 28V40H0Z" />
      </svg>
      <div className="px-4 text-center">
        <div className="flex items-center justify-center gap-1.5 text-[#ffd54a]">
          <Spark className="h-4 w-4" />
          <p className="font-[family-name:var(--font-menu)] text-[1.65rem] leading-none text-[#7a1530]">Our Menu</p>
          <Spark className="h-4 w-4" />
        </div>
        <div className="mt-0.5 flex items-center justify-center gap-2 text-xs font-semibold text-[#3a2418]">
          <span className="h-px w-5 shrink-0 bg-[#ffd54a]" />
          <p className="whitespace-nowrap">Fresh. Tasty. Served hot.</p>
          <span className="h-px w-5 shrink-0 bg-[#ffd54a]" />
        </div>
      </div>
    </div>
  );
}

function MenuNote() {
  return (
    <div className="px-4 pt-6 pb-5 text-center">
      <p className="text-sm leading-5 text-[#2c2118]">Please tell your waiter what you would like.</p>
      <p className="mt-4 text-[11px] text-[#8a6a62]">Dinevo by Scanora Digital</p>
    </div>
  );
}

function MenuSheet({ menu }: { menu: NonNullable<Awaited<ReturnType<typeof resolvePublicMenu>>> }) {
  return (
    <main className="fixed inset-0 flex flex-col overflow-hidden bg-[#fff1d2]">
      <style>{`html,body{height:100%;overflow:hidden}`}</style>
      <div className="mx-auto flex min-h-0 w-full max-w-md flex-1 flex-col px-2.5 pt-1.5 pb-2">
        <article className={`${script.variable} flex min-h-0 flex-1 flex-col overflow-hidden rounded-[28px] bg-[#fff6e8] shadow-[0_16px_40px_rgba(122,21,48,0.18)]`}>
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
