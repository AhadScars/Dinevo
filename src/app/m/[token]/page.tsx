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
      <header className="relative bg-[#0b1f44] text-center text-white">
        <div className="pointer-events-none absolute inset-y-1 left-0 flex w-9 flex-col items-center justify-between py-1 text-[#9eb6ff]">
          <BurgerIcon className="h-7 w-7 -rotate-12" />
          <FriesIcon className="h-6 w-6 rotate-6 text-[#c9d4e8]" />
        </div>
        <div className="pointer-events-none absolute inset-y-1 right-0 flex w-9 flex-col items-center justify-between py-1 text-[#9eb6ff]">
          <PizzaIcon className="h-7 w-7 rotate-12" />
          <BowlIcon className="h-6 w-6 -rotate-6 text-[#c9d4e8]" />
        </div>
        <div className="relative z-10 px-10 pt-2 pb-1">
          <div className="flex flex-col items-center gap-0.5">
            {menu.address ? (
              <p className="flex items-center justify-center gap-1 text-xs leading-4 text-[#d5e2f5]">
                <PinIcon />
                <span>{menu.address}</span>
              </p>
            ) : null}
            <p className="flex items-center justify-center gap-1 text-xs leading-4 font-semibold text-white">
              <PhoneIcon />
              <span>{menu.phone}</span>
            </p>
            {menu.gstNumber ? <p className="text-[11px] leading-4 tracking-wide text-[#c9d4e8]">GSTIN {menu.gstNumber}</p> : null}
          </div>
          <div className="mt-1 flex items-center justify-center gap-1.5 text-[#9eb6ff]">
            <Spark className="h-4 w-4" />
            <ClocheIcon className="h-5 w-5" />
            <Spark className="h-4 w-4" />
          </div>
          <h1 className="mt-0.5 font-[family-name:var(--font-menu)] text-[1.85rem] leading-none">
            <span className="text-white">{lead}</span>
            {rest ? <span className="text-[#9eb6ff]"> {rest}</span> : null}
          </h1>
          <div className="mt-1 flex items-center justify-center gap-2 text-[10px] tracking-[0.22em] text-[#9eb6ff] uppercase">
            <span className="h-px w-6 bg-[#2f6bff]" />
            Dinevo
            <span className="h-px w-6 bg-[#2f6bff]" />
          </div>
        </div>
      </header>
      <svg viewBox="0 0 360 40" preserveAspectRatio="none" className="-mt-px block h-8 w-full" aria-hidden>
        <path fill="#0b1f44" d="M0 0H360V16C270 4 90 4 0 16Z" />
        <path fill="#2f6bff" d="M0 16C90 4 270 4 360 16V28C270 16 90 16 0 28Z" />
        <path fill="#f4f7ff" d="M0 28C90 16 270 16 360 28V40H0Z" />
      </svg>
      <div className="px-4 text-center">
        <div className="flex items-center justify-center gap-1.5 text-[#2f6bff]">
          <Spark className="h-4 w-4" />
          <p className="font-[family-name:var(--font-menu)] text-[1.65rem] leading-none text-[#0b1f44]">Our Menu</p>
          <Spark className="h-4 w-4" />
        </div>
        <div className="mt-0.5 flex items-center justify-center gap-2 text-xs font-semibold text-[#0b1f44]">
          <span className="h-px w-5 shrink-0 bg-[#2f6bff]" />
          <p className="whitespace-nowrap">Fresh. Tasty. Served hot.</p>
          <span className="h-px w-5 shrink-0 bg-[#2f6bff]" />
        </div>
        {menu.welcome ? <p className="mx-auto mt-3 max-w-xs text-xs leading-5 text-[#3d4d66]">{menu.welcome}</p> : null}
      </div>
    </div>
  );
}

function MenuNote() {
  return (
    <div className="px-4 pt-6 pb-5 text-center">
      <p className="text-sm leading-5 text-[#0b1f44]">Please tell your waiter what you would like.</p>
      <p className="mt-4 text-[11px] text-[#5b6b80]">Dinevo by Scanora Digital</p>
    </div>
  );
}

function MenuSheet({ menu }: { menu: NonNullable<Awaited<ReturnType<typeof resolvePublicMenu>>> }) {
  return (
    <main className="fixed inset-0 flex flex-col overflow-hidden bg-[#ffffff]">
      <style>{`html,body{height:100%;overflow:hidden}`}</style>
      <div className="mx-auto flex min-h-0 w-full max-w-md flex-1 flex-col px-2.5 pt-1.5 pb-2">
        <article className={`${script.variable} flex min-h-0 flex-1 flex-col overflow-hidden rounded-[28px] bg-[#f4f7ff] shadow-[0_16px_40px_rgba(11,31,68,0.18)]`}>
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
