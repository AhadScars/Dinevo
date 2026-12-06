import Link from "next/link";
import { CompanyFrame, CompanyIntro, CompanyMore } from "@/components/company-site";
import { primaryButton } from "@/components/ui";

export const metadata = {
  title: { absolute: "What we do · Scanora Digital" },
  description: "Scanora Digital makes Dinevo, a QR menu for restaurants. One code on every table. Guests order with the waiter.",
};

export default function WhatWeDoPage() {
  return (
    <CompanyFrame>
      <article className="mx-auto max-w-3xl px-5 py-14 md:py-20">
        <CompanyIntro
          kicker="What we do"
          title="We make Dinevo"
          lede="Today, Scanora Digital makes one product. Dinevo is a QR menu for restaurants. More products will be added when they are ready to use."
        />
        <div className="mt-10 space-y-8 text-base leading-7 text-[#5c3a32]">
          <section>
            <h2 className="font-display text-3xl text-[#7a1530]">One code for every table</h2>
            <p className="mt-3">
              The restaurant gets one QR. The same code goes on every table. The owner adds categories and dishes, sets prices in rupees, and can hide a dish that has run out. Each category can carry a photo. A dish shows its name, its price, and a veg or non-veg mark.
            </p>
          </section>
          <section>
            <h2 className="font-display text-3xl text-[#7a1530]">Guests read. The waiter takes the order.</h2>
            <p className="mt-3">
              A guest scans, reads one category at a time, and tells the waiter what they would like. Orders are not placed from the menu page, and the page does not take a payment.
            </p>
          </section>
          <section>
            <h2 className="font-display text-3xl text-[#7a1530]">A short trial, then a plan</h2>
            <p className="mt-3">
              A new restaurant can try the full menu for 3 days. After that, the plan is ₹299 for 30 days or ₹999 for a year. Moving an existing menu into Dinevo is free. The Dinevo page explains that move.
            </p>
            <Link href="/dinevo" className={`${primaryButton} mt-5`}>
              Open Dinevo
            </Link>
          </section>
        </div>
      </article>
      <CompanyMore except="/what-we-do" />
    </CompanyFrame>
  );
}
