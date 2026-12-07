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

export function CompanyFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-full bg-[#fff1d2] text-[#2c2118]">
      <header className="sticky top-0 z-20 border-b border-[#f0d7a8] bg-[#fff1d2]/95 backdrop-blur">
        <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 lg:px-5">
          <Wordmark inline name="Scanora" mark="Digital" />
          <HomeNav items={companyNav} className="hidden items-center gap-5 text-sm font-medium whitespace-nowrap text-[#7a1530] lg:flex" />
          <div className="hidden gap-2 lg:flex">
            <Link href="/contact" className={primaryButton}>
              Contact us
            </Link>
          </div>
          <PhoneMenu items={companyPages} startHref="/contact" startLabel="Contact us" until="lg" login={false} />
        </div>
      </header>
      {children}
      <footer className="border-t border-[#f0d7a8]">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-[family-name:var(--font-menu)] text-3xl text-[#7a1530]">Scanora</p>
            <p className="mt-2 text-sm leading-6 text-[#5c3a32]">Scanora Digital. Where Scanner Meets Technology.</p>
          </div>
          <div>
            <p className="text-xs tracking-[0.16em] text-[#8a6a62] uppercase">Company</p>
            <div className="mt-3 grid gap-2 text-sm font-medium text-[#7a1530]">
              <Link href="/who-we-are">Who we are</Link>
              <Link href="/vision">Vision</Link>
              <Link href="/products">Our products</Link>
            </div>
          </div>
          <div>
            <p className="text-xs tracking-[0.16em] text-[#8a6a62] uppercase">Support</p>
            <div className="mt-3 grid gap-2 text-sm font-medium text-[#7a1530]">
              <Link href="/faq">FAQ</Link>
              <Link href="/contact">Contact us</Link>
            </div>
          </div>
          <div>
            <p className="text-xs tracking-[0.16em] text-[#8a6a62] uppercase">Call</p>
            <div className="mt-3 grid gap-2 text-sm font-semibold text-[#7a1530]">
              <a href="tel:+919140980834">+91 91409 80834</a>
              <a href="tel:+919335536438">+91 93355 36438</a>
            </div>
          </div>
        </div>
        <p className="border-t border-[#f0d7a8] px-5 py-5 text-center text-sm text-[#5c3a32]">
          Scanora Digital is an Indian company.
        </p>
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


