import Link from "next/link";
import { CompanyFrame, CompanyIntro } from "@/components/company-site";
import { primaryButton } from "@/components/ui";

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
          lede="This is the only company page that lists a product. Open a product to see its price, its account, and how it works."
        />
        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <section className="flex flex-col rounded-[28px] border border-[#ffd54a] bg-[#7a1530] p-6 text-white">
            <p className="text-xs tracking-[0.16em] text-[#ffd54a] uppercase">Live</p>
            <h2 className="mt-3 font-display text-4xl">Dinevo</h2>
            <p className="mt-3 flex-1 text-sm leading-7 text-[#f6d7c8]">
              A QR menu for restaurants. One code on every table. Guests read the dishes and order with the waiter. Three days free, then ₹299 for 30 days or ₹999 for a year. Moving your current menu in is free.
            </p>
            <Link href="/dinevo" className={`${primaryButton} mt-6 self-start`}>
              Open Dinevo
            </Link>
          </section>
          <section className="flex flex-col rounded-[28px] border border-[#f3e0b8] bg-white p-6">
            <p className="text-xs tracking-[0.16em] text-[#8a6a62] uppercase">Coming next</p>
            <h2 className="mt-3 font-display text-4xl text-[#7a1530]">More from Scanora</h2>
            <p className="mt-3 flex-1 text-sm leading-7 text-[#5c3a32]">
              Nothing else is for sale yet. When the next product is ready, it will be listed here with its own page and its own price.
            </p>
            <p className="mt-6 text-sm font-semibold text-[#7a1530]">You can use Dinevo today.</p>
          </section>
        </div>
      </article>
    </CompanyFrame>
  );
}
