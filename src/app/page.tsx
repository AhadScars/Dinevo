import Link from "next/link";
import { redirect } from "next/navigation";
import { CompanyFrame, companyPages } from "@/components/company-site";
import { primaryButton, quietButton } from "@/components/ui";
import { readEnv } from "@/lib/env";
import { getSession } from "@/lib/session";

export const metadata = {
  title: { absolute: "Scanora Digital" },
  description: "Scanora Digital. Where Scanner Meets Technology. Dinevo is our QR menu for restaurants.",
};

export default async function HomePage() {
  const env = readEnv();
  if (!env.ok) redirect("/setup");
  const session = await getSession();
  if (session?.role === "admin") redirect("/admin");
  if (session?.role === "owner") redirect("/owner");

  return (
    <CompanyFrame>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-24">
        <div>
          <p className="text-xs tracking-[0.18em] text-[#8a6a62] uppercase">Scanora Digital</p>
          <h1 className="mt-3 max-w-xl font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            Where Scanner Meets Technology
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-[#5c3a32]">
            Scanora Digital builds products that start with a scan. Dinevo is the first: a QR menu for restaurants. More products will join it here.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/dinevo" className={primaryButton}>
              Explore Dinevo
            </Link>
            <Link href="/products" className={quietButton}>
              Our products
            </Link>
          </div>
        </div>
        <aside className="rounded-[28px] bg-[#7a1530] px-8 py-10 text-white shadow-[0_16px_40px_rgba(122,21,48,0.16)]">
          <p className="text-xs tracking-[0.18em] text-[#ffd54a] uppercase">Now available</p>
          <p className="mt-3 font-[family-name:var(--font-menu)] text-5xl leading-none">Dinevo</p>
          <p className="mt-4 text-sm leading-7 text-[#f6d7c8]">
            One QR for every table. Guests read the menu and order with the waiter. Try it free for 3 days.
          </p>
          <Link href="/dinevo" className={`${primaryButton} mt-8`}>
            See the product
          </Link>
        </aside>
      </section>

      <section id="products" className="scroll-mt-24 border-t border-[#f0d7a8] bg-[#fff6e8]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-xs tracking-[0.18em] text-[#8a6a62] uppercase">Products</p>
          <h2 className="mt-3 max-w-xl font-display text-3xl tracking-tight sm:text-4xl md:text-5xl">What we make</h2>
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            <article className="flex flex-col rounded-[28px] border border-[#ffd54a] bg-[#7a1530] p-6 text-white">
              <p className="text-xs tracking-[0.16em] text-[#ffd54a] uppercase">Live</p>
              <h3 className="mt-3 font-display text-4xl">Dinevo</h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-[#f6d7c8]">
                A QR menu for restaurants. One code on every table, prices you can change from your phone, and a free move of your current menu. Three days free, then ₹299 for 30 days or ₹999 for a year.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/dinevo" className={primaryButton}>
                  Open Dinevo
                </Link>
                <Link href="/talk-to-us" className="inline-flex items-center justify-center rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white">
                  Talk to us
                </Link>
              </div>
            </article>
            <article className="flex flex-col rounded-[28px] border border-[#f3e0b8] bg-white p-6">
              <p className="text-xs tracking-[0.16em] text-[#8a6a62] uppercase">Coming next</p>
              <h3 className="mt-3 font-display text-4xl text-[#7a1530]">More from Scanora</h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-[#5c3a32]">
                Dinevo is the first product. The next ones will be listed on this page as they are ready. Each product keeps its own page, the way Dinevo does.
              </p>
              <p className="mt-6 text-sm font-semibold text-[#7a1530]">This space stays open for them.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="border-t border-[#f0d7a8]">
        <div className="mx-auto grid max-w-6xl gap-4 px-5 py-16 sm:grid-cols-3 md:py-20">
          {[
            ["Scan", "A code, a card, or a document is the start of the product."],
            ["Build", "Each product is a full tool, with its own page, price, and account."],
            ["Stay", "Dinevo is here now. The company page is where the next products will appear."],
          ].map(([title, text]) => (
            <article key={title} className="rounded-2xl border border-[#f3e0b8] bg-white p-6">
              <h2 className="font-display text-3xl text-[#7a1530]">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-[#5c3a32]">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-[#f0d7a8]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-xs tracking-[0.18em] text-[#8a6a62] uppercase">The company</p>
          <h2 className="mt-3 max-w-xl font-display text-3xl tracking-tight sm:text-4xl md:text-5xl">Read more about Scanora</h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {companyPages.map((page) => (
              <Link key={page.href} href={page.href} className="rounded-2xl border border-[#f3e0b8] bg-white p-5 hover:border-[#7a1530]">
                <h3 className="font-display text-2xl text-[#7a1530]">{page.label}</h3>
                <p className="mt-2 text-sm leading-6 text-[#5c3a32]">{page.blurb}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </CompanyFrame>
  );
}
