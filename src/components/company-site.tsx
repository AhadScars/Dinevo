import Link from "next/link";
import { HomeNav, PhoneMenu } from "@/components/home-nav";
import { Wordmark, primaryButton, quietButton } from "@/components/ui";

export type CompanyPage = { href: string; label: string; blurb: string };

export const companyPages: CompanyPage[] = [
  { href: "/who-we-are", label: "Who we are", blurb: "Scanora Digital, and the product it ships." },
  { href: "/vision", label: "Our vision", blurb: "A scan should open something useful, right away." },
  { href: "/what-we-do", label: "What we do", blurb: "Dinevo is the product we ship today." },
  { href: "/how-we-work", label: "How we work", blurb: "From the account Scanora opens to the QR on the table." },
  { href: "/products", label: "Products", blurb: "Dinevo is live. More products will be listed here." },
  { href: "/for-restaurants", label: "For restaurants", blurb: "One QR, your prices, and a free move of your menu." },
  { href: "/for-guests", label: "For guests", blurb: "You scanned a restaurant's menu. Ask the waiter." },
  { href: "/faq", label: "FAQ", blurb: "Company questions. Product questions stay on the Dinevo page." },
  { href: "/talk-to-us", label: "Talk to us", blurb: "Scanora opens new accounts. Guests talk to the restaurant." },
];

const headerHrefs = ["/who-we-are", "/vision", "/products", "/faq", "/talk-to-us"];

export const companyNav = headerHrefs.map((href) => {
  const page = companyPages.find((item) => item.href === href);
  if (!page) throw new Error(`Missing company page ${href}`);
  return { href: page.href, label: page.label === "Our vision" ? "Vision" : page.label };
});

export function CompanyFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-full bg-[#fff1d2] text-[#2c2118]">
      <header className="sticky top-0 z-20 border-b border-[#f0d7a8] bg-[#fff1d2]/95 backdrop-blur">
        <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 lg:px-5">
          <Wordmark compact name="Scanora" mark="Digital" />
          <HomeNav items={companyNav} className="hidden items-center gap-5 text-sm font-medium whitespace-nowrap text-[#7a1530] lg:flex" />
          <div className="hidden gap-2 lg:flex">
            <Link href="/login" className={quietButton}>
              Log in
            </Link>
            <Link href="/dinevo" className={primaryButton}>
              Dinevo
            </Link>
          </div>
          <PhoneMenu items={companyPages} startHref="/dinevo" startLabel="Dinevo" until="lg" />
        </div>
      </header>
      {children}
      <footer className="border-t border-[#f0d7a8]">
        <div className="mx-auto max-w-6xl px-5 py-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-[family-name:var(--font-menu)] text-3xl text-[#7a1530]">Scanora</p>
              <p className="mt-1 text-sm text-[#5c3a32]">Scanora Digital. Where Scanner Meets Technology.</p>
            </div>
            <div className="flex gap-4 text-sm font-medium text-[#7a1530]">
              <Link href="/dinevo">Dinevo</Link>
              <Link href="/login">Log in</Link>
              <Link href="/talk-to-us">Talk to us</Link>
            </div>
          </div>
          <nav className="mt-6 flex flex-wrap gap-x-4 gap-y-2 border-t border-[#f0d7a8] pt-5 text-sm font-medium text-[#7a1530]">
            {companyPages.map((page) => (
              <Link key={page.href} href={page.href}>
                {page.label}
              </Link>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}

export function CompanyIntro({ kicker, title, lede }: { kicker: string; title: string; lede: string }) {
  return (
    <header className="max-w-3xl">
      <p className="text-xs tracking-[0.18em] text-[#8a6a62] uppercase">{kicker}</p>
      <h1 className="mt-3 font-display text-4xl leading-tight tracking-tight sm:text-5xl">{title}</h1>
      <p className="mt-5 text-base leading-7 text-[#5c3a32]">{lede}</p>
    </header>
  );
}

export function CompanyMore({ except }: { except: string }) {
  const rest = companyPages.filter((page) => page.href !== except);
  return (
    <section className="border-t border-[#f0d7a8] bg-[#fff6e8]">
      <div className="mx-auto max-w-6xl px-5 py-12 md:py-16">
        <h2 className="font-display text-3xl tracking-tight text-[#7a1530]">More about Scanora</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((page) => (
            <Link key={page.href} href={page.href} className="rounded-2xl border border-[#f3e0b8] bg-white p-5 hover:border-[#7a1530]">
              <h3 className="font-display text-2xl text-[#7a1530]">{page.label}</h3>
              <p className="mt-2 text-sm leading-6 text-[#5c3a32]">{page.blurb}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
