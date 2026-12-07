import Link from "next/link";
import { redirect } from "next/navigation";
import { CompanyFrame } from "@/components/company-site";
import { primaryButton, quietButton } from "@/components/ui";
import { readEnv } from "@/lib/env";
import { getSession } from "@/lib/session";

export const metadata = {
  title: { absolute: "Scanora Digital" },
  description: "Scanora Digital. Where Scanner Meets Technology.",
};

const links = [
  { href: "/who-we-are", label: "Who we are" },
  { href: "/vision", label: "Vision" },
  { href: "/products", label: "Our products" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact us" },
];

const points = [
  ["The company", "This website is Scanora. A product is not described on these pages."],
  ["The product", "Each product has its own page, its own price, and its own account."],
  ["The scan", "A person should see what they came for, without making an account first."],
];

const steps = [
  ["01", "We make it", "A product is finished before it is announced."],
  ["02", "It gets a page", "The price and the way to start live on that page, not here."],
  ["03", "We list it", "Our products is the only place on this site that names what you can use."],
];

export default async function HomePage() {
  const env = readEnv();
  if (!env.ok) redirect("/setup");
  const session = await getSession();
  if (session?.role === "admin") redirect("/admin");
  if (session?.role === "owner") redirect("/owner");

  return (
    <CompanyFrame>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-[1.15fr_0.85fr] md:py-20">
        <div>
          <p className="text-xs tracking-[0.18em] text-[#8a6a62] uppercase">Scanora Digital</p>
          <h1 className="mt-3 max-w-xl font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            Where Scanner Meets Technology
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-[#5c3a32]">
            The parent company. This site stays the company. Products sit on their own pages, and the list is under Our products.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/products" className={primaryButton}>
              Our products
            </Link>
            <Link href="/contact" className={quietButton}>
              Contact us
            </Link>
          </div>
        </div>
        <aside className="rounded-[28px] border border-[#f3e0b8] bg-white p-3 shadow-[0_16px_40px_rgba(122,21,48,0.12)]">
          <div className="rounded-[22px] bg-[#7a1530] px-6 py-8 text-white">
            <p className="text-xs tracking-[0.16em] text-[#ffd54a] uppercase">Scanora Digital</p>
            <p className="mt-3 font-[family-name:var(--font-menu)] text-5xl leading-none">Scanora</p>
            <p className="mt-4 text-sm leading-6 text-[#f6d7c8]">Where Scanner Meets Technology</p>
          </div>
          <ul className="grid gap-2 px-2 py-4">
            {["Company site", "Separate product pages", "Listed when ready to use"].map((item) => (
              <li key={item} className="flex items-center gap-3 rounded-2xl bg-[#fff6e8] px-4 py-3 text-sm font-semibold text-[#2c2118]">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#7a1530]" />
                {item}
              </li>
            ))}
          </ul>
          <div className="px-2 pb-2">
            <Link href="/products" className={`${primaryButton} w-full`}>
              See the list
            </Link>
          </div>
        </aside>
      </section>

      <section className="border-y border-[#f0d7a8] bg-[#fff6e8]">
        <div className="mx-auto max-w-6xl px-5 py-4">
          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="shrink-0 rounded-xl border border-[#f3e0b8] bg-white px-4 py-3 text-sm font-semibold text-[#7a1530]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <p className="text-xs tracking-[0.18em] text-[#8a6a62] uppercase">The company</p>
        <h2 className="mt-3 max-w-xl font-display text-3xl tracking-tight sm:text-4xl">One company. Separate products.</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {points.map(([title, text]) => (
            <article key={title} className="rounded-[28px] border border-[#f3e0b8] bg-white p-6">
              <h3 className="font-display text-2xl text-[#7a1530]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#5c3a32]">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-[#f0d7a8] bg-[#fff6e8]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-xs tracking-[0.18em] text-[#8a6a62] uppercase">How this site works</p>
          <h2 className="mt-3 max-w-xl font-display text-3xl tracking-tight sm:text-4xl">A product is not mixed into the company pages.</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {steps.map(([number, title, text]) => (
              <li key={number} className="rounded-[28px] border border-[#f3e0b8] bg-white p-6">
                <p className="font-display text-3xl text-[#7a1530]">{number}</p>
                <h3 className="mt-2 text-lg font-semibold text-[#7a1530]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#5c3a32]">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-[28px] bg-[#7a1530] px-6 py-10 text-white md:flex-row md:items-center md:px-12">
          <div>
            <h2 className="font-display text-3xl tracking-tight sm:text-4xl">See what is ready.</h2>
            <p className="mt-3 max-w-lg text-sm leading-7 text-[#f6d7c8]">
              Open Our products. From there, each product has its own page.
            </p>
          </div>
          <Link href="/products" className={primaryButton}>
            Our products
          </Link>
        </div>
      </section>
    </CompanyFrame>
  );
}
