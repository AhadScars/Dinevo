import type { Metadata } from "next";
import { Lobster } from "next/font/google";
import { MenuBoard } from "@/components/menu-board";
import { BurgerIcon, ClocheIcon, FriesIcon, PhoneIcon, PinIcon, PizzaIcon, Spark } from "@/components/menu-icons";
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
      <header className="relative overflow-hidden bg-[#7a1530] px-5 pt-5 pb-3 text-center text-white">
        <BurgerIcon className="absolute top-2 left-1 h-14 w-14 -rotate-12 text-[#ff8f86]" />
        <PizzaIcon className="absolute top-2 right-1 h-14 w-14 rotate-12 text-[#ff8f86]" />
        <FriesIcon className="absolute right-6 bottom-1 h-10 w-10 text-[#ff8f86]" />
        <div className="relative">
          <div className="flex items-center justify-center gap-2 text-[#ffd54a]">
            <Spark className="h-5 w-5" />
            <ClocheIcon />
            <Spark className="h-5 w-5" />
          </div>
          <h1 className="mt-1 font-[family-name:var(--font-menu)] text-[2.6rem] leading-none">
            <span className="text-white">{lead}</span>
            {rest ? <span className="text-[#ffd54a]"> {rest}</span> : null}
          </h1>
          <div className="mt-2 flex items-center justify-center gap-2 text-[11px] tracking-[0.28em] text-[#ffd54a] uppercase">
            <span className="h-px w-8 bg-[#ffd54a]" />
            Dinevo
            <span className="h-px w-8 bg-[#ffd54a]" />
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-[#ffe7a3]">
            {menu.address ? (
              <p className="inline-flex items-center gap-1.5">
                <PinIcon />
                {menu.address}
              </p>
            ) : null}
            {menu.address ? <span className="text-[#ffd54a]">|</span> : null}
            <p className="inline-flex items-center gap-1.5 leading-none">
              <PhoneIcon />
              <span>{menu.phone}</span>
            </p>
          </div>
          {menu.gstNumber ? <p className="mt-2 text-xs tracking-wide text-[#ffd0d8]">GSTIN {menu.gstNumber}</p> : null}
        </div>
      </header>
      <svg viewBox="0 0 360 56" preserveAspectRatio="none" className="-mt-px block h-14 w-full" aria-hidden>
        <path fill="#7a1530" d="M0 0H360V28C270 6 90 6 0 28Z" />
        <path fill="#ffd54a" d="M0 28C90 6 270 6 360 28V46C270 24 90 24 0 46Z" />
        <path fill="#fff6e8" d="M0 46C90 24 270 24 360 46V56H0Z" />
      </svg>
      <div className="px-4 pt-1 text-center">
        <div className="flex items-center justify-center gap-2 text-[#ffd54a]">
          <Spark />
          <p className="font-[family-name:var(--font-menu)] text-4xl text-[#7a1530]">Our Menu</p>
          <Spark />
        </div>
        <div className="mt-1 flex items-center justify-center gap-2 text-sm font-semibold text-[#3a2418]">
          <span className="h-px w-6 shrink-0 bg-[#ffd54a]" />
          <p className="whitespace-nowrap">Fresh. Tasty. Served hot.</p>
          <span className="h-px w-6 shrink-0 bg-[#ffd54a]" />
        </div>
      </div>
    </div>
  );
}

function MenuNote() {
  return (
    <div className="pt-6 pb-5">
      <div className="flex items-center gap-3 rounded-full bg-[#7a1530] px-4 py-3 text-[#fff6e4]">
        <ClocheIcon />
        <span className="h-8 w-px shrink-0 bg-[#ffd54a]" />
        <p className="flex-1 whitespace-nowrap text-center text-xs leading-5 italic">
  Please tell your waiter what you would like.
</p>
        <Spark className="h-5 w-5 shrink-0 text-[#ffd54a]" />
      </div>
      <p className="mt-4 text-center text-[11px] text-[#8a6a62]">Dinevo by DigiHub Solutions</p>
    </div>
  );
}

function MenuSheet({ menu }: { menu: NonNullable<Awaited<ReturnType<typeof resolvePublicMenu>>> }) {
  return (
    <main className="fixed inset-0 flex flex-col overflow-hidden bg-[#fff1d2]">
      <style>{`html,body{height:100%;overflow:hidden}`}</style>
      <div className="mx-auto flex min-h-0 w-full max-w-md flex-1 flex-col px-3 py-3">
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
