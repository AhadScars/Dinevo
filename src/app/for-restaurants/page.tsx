import Link from "next/link";
import { CompanyFrame, CompanyIntro, CompanyMore } from "@/components/company-site";
import { primaryButton, quietButton } from "@/components/ui";

export const metadata = {
  title: { absolute: "For restaurants · Scanora Digital" },
  description: "Dinevo gives a restaurant one QR for every table. Try it free for 3 days, then ₹299 for 30 days or ₹999 for a year.",
};

const points = [
  ["One QR", "Print it once and put the same code on every table. Renewing keeps that code."],
  ["Your menu", "Add categories and dishes, set the price in rupees, and hide a dish when it runs out."],
  ["Your guests", "They scan, browse, and tell the waiter. The page does not place the order or take a payment."],
  ["A free move", "Already have a menu? The Dinevo page explains the free move into your account."],
];

export default function ForRestaurantsPage() {
  return (
    <CompanyFrame>
      <article className="mx-auto max-w-3xl px-5 py-14 md:py-20">
        <CompanyIntro
          kicker="For restaurants"
          title="A menu your tables can open"
          lede="Register, choose a plan, and we open the account. You get one QR to print. Three days are free. Then it is ₹299 for 30 days, or ₹999 for a year."
        />
        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {points.map(([title, text]) => (
            <article key={title} className="rounded-2xl border border-[#f3e0b8] bg-white p-5">
              <h2 className="font-display text-2xl text-[#7a1530]">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-[#5c3a32]">{text}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/register" className={primaryButton}>
            Register
          </Link>
          <Link href="/dinevo" className={quietButton}>
            See Dinevo
          </Link>
          <Link href="/login" className={quietButton}>
            Log in
          </Link>
        </div>
      </article>
      <CompanyMore except="/for-restaurants" />
    </CompanyFrame>
  );
}
