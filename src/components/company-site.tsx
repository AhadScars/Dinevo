import Link from "next/link";
import { HomeNav, PhoneMenu } from "@/components/home-nav";

export type CompanyPage = { href: string; label: string; blurb: string };

export const companyPages: CompanyPage[] = [
  { href: "/who-we-are", label: "Who we are", blurb: "Scanora Digital, the parent company." },
  { href: "/vision", label: "Our vision", blurb: "A scan should open the thing someone came for." },
  { href: "/products", label: "Our products", blurb: "What Scanora makes, each on its own page." },
  { href: "/faq", label: "FAQ", blurb: "Questions about the company." },
  { href: "/contact", label: "Contact us", blurb: "Call or email Scanora Digital, or send a message." },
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

export const companyEmail = "scanoradigital@gmail.com";

export function CompanyFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-white text-[#0b1f44]">
      <style>{`html{background:#ffffff}`}</style>
      <header className="sticky top-0 z-20 border-b border-[#e5e7eb] bg-white">
        <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 lg:px-5">
          <Link href="/" className="inline-flex shrink-0 items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/scanora-logo.png" alt="Scanora Digital" className="h-10 w-auto sm:h-12" />
          </Link>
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
      <footer className="border-t-[3px] border-[#2f6bff] bg-[#0b1f44] text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.35fr_0.7fr_0.9fr] md:py-16">
          <div>
            <p className="font-[family-name:var(--font-menu)] text-4xl leading-none">Scanora</p>
            <p className="mt-3 text-sm text-[#c9d4e8]">Scanora Digital. Where Scanner Meets Technology.</p>
            <p className="mt-4 max-w-sm text-sm leading-6 text-[#d5e2f5]">Building smart, simple, and accessible digital solutions that make everyday experiences seamless.</p>
            <div className="mt-5 flex gap-3">
              <a href="https://www.instagram.com/scanoradigital" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-[#d5e2f5] hover:border-white hover:text-white">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                  <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a href="https://www.facebook.com/people/Scanora-Digital/61595312403557/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-[#d5e2f5] hover:border-white hover:text-white">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
                  <path d="M14.5 8.5V6.8c0-.7.5-1 1.2-1H17V3h-2.1C12.4 3 11 4.5 11 6.6v1.9H9v2.8h2V21h3.5v-9.7h2.3l.4-2.8h-2.7z" />
                </svg>
              </a>
            </div>
          </div>
          <nav aria-label="Quick links">
            <p className="text-xs tracking-[0.16em] text-[#9eb6ff] uppercase">Quick links</p>
            <ul className="mt-4 grid gap-2.5 text-sm font-medium text-[#d5e2f5]">
              {companyPages.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className="hover:text-white">{page.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-xs tracking-[0.16em] text-[#9eb6ff] uppercase">Contact us</p>
            <div className="mt-4 grid gap-2 text-sm font-medium text-[#d5e2f5]">
              <a href="tel:+919140980834" className="hover:text-white">+91 91409 80834</a>
              <a href="tel:+919335536438" className="hover:text-white">+91 93355 36438</a>
              <a href={`mailto:${companyEmail}`} className="hover:text-white">{companyEmail}</a>
              <p className="pt-1 text-[#c9d4e8]">Kanpur, Uttar Pradesh, India</p>
            </div>
            <p className="mt-8 text-xs tracking-[0.16em] text-[#9eb6ff] uppercase">Products</p>
            <Link href="/dinevo" className="mt-4 inline-block text-sm font-medium text-[#d5e2f5] hover:text-white">Dinevo</Link>
          </div>
        </div>
        <div className="border-t border-white/15">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-5 text-sm text-[#c9d4e8] sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p>© 2026 Scanora Digital. All Rights Reserved.</p>
              <div className="mt-2 flex gap-4 font-medium text-[#d5e2f5]">
                <Link href="/privacy" className="hover:text-white">Privacy policy</Link>
                <Link href="/terms" className="hover:text-white">Terms</Link>
              </div>
            </div>
            <p>Designed to Simplify. Built to Innovate.</p>
          </div>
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
