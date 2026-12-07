import Link from "next/link";
import { CompanyFrame, CompanyIntro } from "@/components/company-site";
import { primaryButton } from "@/components/ui";

export const metadata = {
  title: { absolute: "Contact us · Scanora Digital" },
  description: "Scanora Digital does not list a public phone or email. Products are on Our products.",
};

export default function ContactPage() {
  return (
    <CompanyFrame>
      <article className="mx-auto max-w-3xl px-5 py-14 md:py-20">
        <CompanyIntro
          kicker="Scanora Digital"
          title="Contact us"
          lede="This site does not list a public phone number, a public email, or a sign-up form. Scanora opens an account when you ask for a product."
        />
        <div className="mt-10 rounded-[28px] border border-[#f3e0b8] bg-white p-6">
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
