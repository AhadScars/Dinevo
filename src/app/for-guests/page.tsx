import Link from "next/link";
import { CompanyFrame, CompanyIntro, CompanyMore } from "@/components/company-site";

export const metadata = {
  title: { absolute: "For guests · Scanora Digital" },
  description: "If you scanned a QR at a table, that menu belongs to the restaurant. Ask the waiter what you would like to order.",
};

export default function ForGuestsPage() {
  return (
    <CompanyFrame>
      <article className="mx-auto max-w-3xl px-5 py-14 md:py-20">
        <CompanyIntro
          kicker="For guests"
          title="You opened a restaurant's menu"
          lede="The name, the address, and the phone on that page belong to the restaurant. Scanora Digital made the page. We do not take your order."
        />
        <div className="mt-10 space-y-4">
          {[
            ["Tell the waiter", "Read the dishes, then say what you would like. Orders are not placed from the menu page."],
            ["Ask the restaurant", "A question about a dish, a price, or a missing item goes to the waiter, or to the phone printed on the menu."],
            ["Nothing to pay here", "The menu page does not take a card, a wallet, or a tip."],
          ].map(([title, text]) => (
            <article key={title} className="rounded-2xl border border-[#f3e0b8] bg-white p-5">
              <h2 className="font-display text-2xl text-[#7a1530]">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-[#5c3a32]">{text}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 text-sm leading-6 text-[#5c3a32]">
          If you run the restaurant, start on <Link href="/for-restaurants" className="font-semibold text-[#7a1530] underline decoration-[#ffd54a] underline-offset-4">For restaurants</Link>.
        </p>
      </article>
      <CompanyMore except="/for-guests" />
    </CompanyFrame>
  );
}
