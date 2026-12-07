import Link from "next/link";
import { CompanyFrame, CompanyIntro, CompanyMore } from "@/components/company-site";
import { primaryButton } from "@/components/ui";

export const metadata = {
  title: { absolute: "Products · Scanora Digital" },
  description: "Dinevo is the live Scanora Digital product, a QR menu for restaurants. More products will be listed when they are ready.",
};

export default function ProductsPage() {
  return (
    <CompanyFrame>
      <article className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <CompanyIntro
          kicker="Products"
          title="What Scanora makes"
          lede="Dinevo is available now. The next products will be listed on this page when they are ready, each with its own page."
        />
        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <section className="flex flex-col rounded-[28px] border border-[#ffd54a] bg-[#7a1530] p-6 text-white">
            <p className="text-xs tracking-[0.16em] text-[#ffd54a] uppercase">Live</p>
            <h2 className="mt-3 font-display text-4xl">Dinevo</h2>
            <p className="mt-3 flex-1 text-sm leading-7 text-[#f6d7c8]">
              A QR menu for restaurants. One code on every table. Guests read the dishes and order with the waiter. Three days free, then ₹299 for 30 days or ₹999 for a year. Moving your current menu in is free.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/dinevo" className={primaryButton}>
                Open Dinevo
              </Link>
              <Link href="/talk-to-us" className="inline-flex items-center justify-center rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white">
                Talk to us
              </Link>
            </div>
          </section>
          <section className="flex flex-col rounded-[28px] border border-[#f3e0b8] bg-white p-6">
            <p className="text-xs tracking-[0.16em] text-[#8a6a62] uppercase">Coming next</p>
            <h2 className="mt-3 font-display text-4xl text-[#7a1530]">More from Scanora</h2>
            <p className="mt-3 flex-1 text-sm leading-7 text-[#5c3a32]">
              Nothing else is for sale here yet. When a product is ready, it gets its own page, its own price, and a card on this page. Until then, this space stays empty on purpose.
            </p>
            <p className="mt-6 text-sm font-semibold text-[#7a1530]">Dinevo is the product you can use today.</p>
          </section>
        </div>
      </article>
      <CompanyMore except="/products" />
    </CompanyFrame>
  );
}
