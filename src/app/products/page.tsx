import Link from "next/link";
import { CompanyFrame, CompanyIntro, modernPrimary } from "@/components/company-site";

export const metadata = {
  title: { absolute: "Our products · Scanora Digital" },
  description: "Products from Scanora Digital. Dinevo is the one you can use today.",
};

export default function ProductsPage() {
  return (
    <CompanyFrame>
      <article className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <CompanyIntro
          kicker="Scanora Digital"
          title="Our products"
          lede="Open a product to see its price, its account, and how it works. The homepage introduces Dinevo. The details stay here and on its own page."
        />
        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <section className="flex flex-col rounded-[28px] border border-[#0b1f44] bg-[#0b1f44] p-6 text-white shadow-[0_12px_32px_rgba(11,31,68,0.12)]">
            <p className="text-xs tracking-[0.16em] text-[#9eb6ff] uppercase">Live</p>
            <h2 className="mt-3 font-display text-4xl">Dinevo</h2>
            <p className="mt-3 flex-1 text-sm leading-7 text-[#c9d4e8]">
              A QR menu for restaurants. One code on every table. Guests read the dishes and order with the waiter. Three days free, then ₹299 for 30 days or ₹999 for a year. Moving your current menu in is free.
            </p>
            <Link href="/dinevo" className={`${modernPrimary} mt-6 self-start`}>
              Open Dinevo
            </Link>
          </section>
          <section className="flex flex-col rounded-[28px] border border-[#e5e7eb] bg-white p-6 shadow-[0_12px_32px_rgba(11,31,68,0.06)]">
            <p className="text-xs tracking-[0.16em] text-[#5b6b80] uppercase">Coming next</p>
            <h2 className="mt-3 font-display text-4xl text-[#0b1f44]">More from Scanora</h2>
            <p className="mt-3 flex-1 text-sm leading-7 text-[#3d4d66]">
              Nothing else is for sale yet. When the next product is ready, it will be listed here with its own page and its own price.
            </p>
            <p className="mt-6 text-sm font-semibold text-[#2f6bff]">You can use Dinevo today.</p>
          </section>
        </div>
      </article>
    </CompanyFrame>
  );
}
