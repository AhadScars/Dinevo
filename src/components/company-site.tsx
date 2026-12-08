import Link from "next/link";
import { HomeNav, PhoneMenu } from "@/components/home-nav";
import { Wordmark } from "@/components/ui";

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

export const modernPrimary =
  "inline-flex items-center justify-center rounded-full bg-[#2f6bff] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1f5bef]";
export const modernQuiet =
  "inline-flex items-center justify-center rounded-full border border-[#2f6bff] bg-white px-4 py-2 text-sm font-semibold text-[#0b1f44] hover:bg-[#f4f7ff]";
export const modernLink =
  "font-semibold text-[#0b1f44] underline decoration-[#2f6bff] underline-offset-4";

export function CompanyFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-white text-[#0b1f44]">
      <style>{`html{background:#ffffff}`}</style>
      <header className="sticky top-0 z-20 border-b border-[#e5e7eb] bg-white">
        <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 lg:px-5">
          <Wordmark href="/" inline logo name="Scanora" mark="Digital" colors={{ name: "text-[#0b1f44]", mark: "text-[#5b6b80]" }} />
          <HomeNav
            items={companyNav}
            tone="home"
            className="hidden items-center gap-5 text-sm font-medium whitespace-nowrap text-[#0b1f44] lg:flex"
          />
          <div className="hidden gap-2 lg:flex">
            <Link href="/contact" className={modernPrimary}>
              Contact us
            </Link>
          </div>
          <PhoneMenu items={companyPages} startHref="/contact" startLabel="Contact us" until="lg" login={false} tone="home" />
        </div>
      </header>
      <div className="flex-1">{children}</div>
      <footer className="bg-[#0b1f44] text-white">
        <div className="mx-auto max-w-6xl px-5 py-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-[family-name:var(--font-menu)] text-3xl">Scanora</p>
              <p className="mt-1 text-sm text-[#c9d4e8]">Scanora Digital. Where Scanner Meets Technology.</p>
              <div className="mt-3 flex flex-col gap-1 text-sm font-medium text-[#d5e2f5]">
                <a href="tel:+919140980834">+91 91409 80834</a>
                <a href="tel:+919335536438">+91 93355 36438</a>
              </div>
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
    </div>
  );
}

export function CompanyIntro({ kicker, title, lede }: { kicker: string; title: string; lede: string }) {
  return (
    <header className="max-w-3xl">
      <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">{kicker}</p>
      <h1 className="mt-3 font-display text-4xl leading-tight tracking-tight text-[#0b1f44] sm:text-5xl">{title}</h1>
      <p className="mt-5 text-base leading-7 text-[#3d4d66]">{lede}</p>
    </header>
  );
}
