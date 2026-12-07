import Link from "next/link";
import { redirect } from "next/navigation";
import { CompanyFrame } from "@/components/company-site";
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
            Scanora Digital makes Dinevo, a QR menu for restaurants. A guest scans the code on the table, reads the dishes, and orders with the waiter. Other products will be listed here when they are ready to use.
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
            One printed code for every table. You change the prices. Guests read the menu and tell the waiter. The first 3 days are free.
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
                A QR menu for restaurants. One code on every table, prices you can change from your phone, and we will type in the menu you already have. Three days free, then ₹299 for 30 days or ₹999 for a year.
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
                Dinevo is the only product on this site right now. The next one will get its own page, the same way Dinevo does, once it is ready to use.
              </p>
              <p className="mt-6 text-sm font-semibold text-[#7a1530]">Nothing else is listed yet.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="border-t border-[#f0d7a8]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <h2 className="max-w-xl font-display text-3xl tracking-tight sm:text-4xl">For a restaurant</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#5c3a32]">
            Tell us the name, address, phone, and a username. We open the account and give you one QR to print. Guests scan it and order with your waiter. The page does not take the order or a payment.
          </p>
        </div>
      </section>

    </CompanyFrame>
  );
}
