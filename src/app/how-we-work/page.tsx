import Link from "next/link";
import { CompanyFrame, CompanyIntro } from "@/components/company-site";

export const metadata = {
  title: { absolute: "How we work · Scanora Digital" },
  description: "A restaurant registers, Scanora opens the account, and one QR goes on every table. Guests talk to the restaurant.",
};

const steps = [
  ["You tell us about the place", "Name, address, phone, and a username. GSTIN too, if you have one."],
  ["We create the login", "We set the plan. Until the account is on, guests do not see a half-finished menu."],
  ["The menu goes in", "You add the dishes, or send a photo, a PDF, or a list. Typing that menu in is free."],
  ["You print one QR", "The same code goes on every table. Renewing the plan does not change it."],
  ["You keep the prices current", "Change a dish on any day the plan is active. Hide it when it runs out."],
  ["Guests talk to the restaurant", "A question about a dish, a price, or an order goes to the waiter, not to us."],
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
    </CompanyFrame>
  );
}
