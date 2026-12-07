import Link from "next/link";
import { CompanyFrame, CompanyIntro } from "@/components/company-site";

export const metadata = {
  title: { absolute: "Who we are · Scanora Digital" },
  description: "Scanora Digital is the parent company. Products are listed on Our products.",
};

export default function WhoWeArePage() {
  return (
    <CompanyFrame>
      <article className="mx-auto max-w-3xl px-5 py-14 md:py-20">
        <CompanyIntro
          kicker="Who we are"
          title="Scanora Digital"
          lede="Scanora Digital is the parent company. This website is the company, not a product."
        />
        <div className="mt-10 space-y-6 text-base leading-7 text-[#5c3a32]">
          <p>
            Products are listed on Our products. Each one has its own page. We do not describe a product on the company pages, and we do not announce one before people can use it.
          </p>
          <p>
            <Link href="/products" className="font-semibold text-[#7a1530] underline decoration-[#ffd54a] underline-offset-4">Our products</Link>
          </p>
        </div>
      </article>
    </CompanyFrame>
  );
}
