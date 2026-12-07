import Link from "next/link";
import { CompanyFrame, CompanyIntro, CompanyMore } from "@/components/company-site";

export const metadata = {
  title: { absolute: "How we work · Scanora Digital" },
  description: "A restaurant registers, Scanora opens the account, and one QR goes on every table. Guests talk to the restaurant.",
};

const steps = [
  ["Scanora opens it", "The restaurant shares its name, address, phone, and a username. Scanora chooses the plan and creates the login."],
  ["We open the account", "Until the account is open, the menu stays off. Guests do not see a half-ready page."],
  ["The menu goes in", "The restaurant adds categories and dishes, or asks for the free move of a menu it already has."],
  ["One QR is printed", "The same code goes on every table. Renewing the plan keeps that code."],
  ["Prices stay current", "The restaurant updates dishes on any day the plan is active."],
  ["Guests talk to the restaurant", "A question about a dish, a price, or an order goes to the waiter, not to Scanora."],
];

export default function HowWeWorkPage() {
  return (
    <CompanyFrame>
      <article className="mx-auto max-w-3xl px-5 py-14 md:py-20">
        <CompanyIntro
          kicker="How we work"
          title="From the account to the table"
          lede="This site does not list a public phone number or a public email. Scanora opens a new restaurant account. An owner who already has one logs in."
        />
        <ol className="mt-10 space-y-3">
          {steps.map(([title, text], index) => (
            <li key={title} className="flex gap-4 rounded-2xl border border-[#f3e0b8] bg-white p-5">
              <span className="font-display text-2xl text-[#7a1530] tabular-nums">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h2 className="font-display text-2xl text-[#2c2118]">{title}</h2>
                <p className="mt-1 text-sm leading-6 text-[#5c3a32]">{text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-sm leading-6 text-[#5c3a32]">
          The full product, the prices, and the free menu move are on the <Link href="/dinevo" className="font-semibold text-[#7a1530] underline decoration-[#ffd54a] underline-offset-4">Dinevo page</Link>.
        </p>
      </article>
      <CompanyMore except="/how-we-work" />
    </CompanyFrame>
  );
}
