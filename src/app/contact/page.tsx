import Link from "next/link";
import { CompanyFrame, CompanyIntro } from "@/components/company-site";
import { primaryButton } from "@/components/ui";

const phones = [
  { label: "Phone", display: "+91 91409 80834", href: "tel:+919140980834" },
  { label: "Phone", display: "+91 93355 36438", href: "tel:+919335536438" },
];

export const metadata = {
  title: { absolute: "Contact us · Scanora Digital" },
  description: "Call Scanora Digital on +91 91409 80834 or +91 93355 36438.",
};

export default function ContactPage() {
  return (
    <CompanyFrame>
      <article className="mx-auto max-w-3xl px-5 py-14 md:py-20">
        <CompanyIntro
          kicker="Scanora Digital"
          title="Contact us"
          lede="Call either number. There is no sign-up form on this site."
        />
        <ul className="mt-10 grid gap-3 sm:grid-cols-2">
          {phones.map((phone) => (
            <li key={phone.href}>
              <a href={phone.href} className="block rounded-[28px] border border-[#f3e0b8] bg-white p-6 transition-colors hover:border-[#ffd54a]">
                <p className="text-xs tracking-[0.16em] text-[#8a6a62] uppercase">{phone.label}</p>
                <p className="mt-3 font-display text-3xl tracking-tight text-[#7a1530]">{phone.display}</p>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-4 rounded-[28px] border border-[#f3e0b8] bg-white p-6">
          <h2 className="font-display text-3xl text-[#7a1530]">Start from the product</h2>
          <p className="mt-3 text-sm leading-7 text-[#5c3a32]">
            The company pages do not take a product enquiry. Open Our products, then open the product you want. The price and the way to start are on that product's own page.
          </p>
          <Link href="/products" className={`${primaryButton} mt-6`}>
            Our products
          </Link>
        </div>
      </article>
    </CompanyFrame>
  );
}
