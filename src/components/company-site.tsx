import Link from "next/link";
import { HomeNav, PhoneMenu } from "@/components/home-nav";
import { Wordmark, primaryButton } from "@/components/ui";

export type CompanyPage = { href: string; label: string; blurb: string };

export const companyPages: CompanyPage[] = [
  { href: "/who-we-are", label: "Who we are", blurb: "Scanora Digital, the parent company." },
  { href: "/vision", label: "Our vision", blurb: "A scan should open the thing someone came for." },
  { href: "/products", label: "Our products", blurb: "What Scanora makes, each on its own page." },
  { href: "/faq", label: "FAQ", blurb: "Questions about the company." },
  { href: "/contact", label: "Contact us", blurb: "Call Scanora Digital." },
];

const headerHrefs = ["/who-we-are", "/vision", "/products", "/faq"];

export const companyNav = headerHrefs.map((href) => {
  const page = companyPages.find((item) => item.href === href);
  if (!page) throw new Error(`Missing company page ${href}`);
  return { href: page.href, label: page.label === "Our vision" ? "Vision" : page.label };
});

const homePrimary =
  "inline-flex items-center justify-center rounded-full bg-[#2f6bff] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1f5bef]";

export function CompanyFrame({ children, tone = "paper" }: { children: React.ReactNode; tone?: "paper" | "home" }) {
  const home = tone === "home";
  return (
    <div className={home ? "min-h-dvh bg-white text-[#0b1f44]" : "min-h-full bg-[#fff1d2] text-[#2c2118]"}>
      <header className={home ? "sticky top-0 z-20 border-b border-[#e5e7eb] bg-white" : "sticky top-0 z-20 border-b border-[#f0d7a8] bg-[#fff1d2]/95 backdrop-blur"}>
        <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 lg:px-5">
          <Wordmark
            inline
            name="Scanora"
            mark="Digital"
            colors={home ? { name: "text-[#0b1f44]", mark: "text-[#5b6b80]" } : undefined}
          />
          <HomeNav
            items={companyNav}
            tone={home ? "home" : "paper"}
            className={home ? "hidden items-center gap-5 text-sm font-medium whitespace-nowrap text-[#0b1f44] lg:flex" : "hidden items-center gap-5 text-sm font-medium whitespace-nowrap text-[#7a1530] lg:flex"}
          />
          <div className="hidden gap-2 lg:flex">
            <Link href="/contact" className={home ? homePrimary : primaryButton}>
              Contact us
            </Link>
          </div>
          <PhoneMenu items={companyPages} startHref="/contact" startLabel="Contact us" until="lg" login={false} tone={home ? "home" : "paper"} />
        </div>
      </header>
      {children}
      {home ? (
        <footer className="bg-[#0b1f44] text-white">
          <div className="mx-auto max-w-6xl px-5 py-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-[family-name:var(--font-menu)] text-3xl">Scanora</p>
                <p className="mt-1 text-sm text-[#c9d4e8]">Scanora Digital. Where Scanner Meets Technology.</p>
              </div>
              <div className="flex gap-4 text-sm font-medium text-white">
                <Link href="/products">Our products</Link>
                <Link href="/contact">Contact us</Link>
              </div>
            </div>
            <nav className="mt-6 flex flex-wrap gap-x-4 gap-y-2 border-t border-white/15 pt-5 text-sm font-medium text-[#d5e2f5]">
              {companyPages.map((page) => (
                <Link key={page.href} href={page.href}>
                  {page.label}
                </Link>
              ))}
            </nav>
          </div>
        </footer>
      ) : (
        <footer className="border-t border-[#f0d7a8]">
          <div className="mx-auto max-w-6xl px-5 py-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-[family-name:var(--font-menu)] text-3xl text-[#7a1530]">Scanora</p>
                <p className="mt-1 text-sm text-[#5c3a32]">Scanora Digital. Where Scanner Meets Technology.</p>
              </div>
              <div className="flex gap-4 text-sm font-medium text-[#7a1530]">
                <Link href="/products">Our products</Link>
                <Link href="/contact">Contact us</Link>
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
      )}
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


