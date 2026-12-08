import Link from "next/link";
import { CompanyFrame, CompanyIntro, modernLink } from "@/components/company-site";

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
          lede="Scanora Digital is the parent company. This website is the company. The homepage introduces what you can use, and Our products lists it."
        />
        <div className="mt-10 space-y-6 text-base leading-7 text-[#3d4d66]">
          <p>
            Each product has its own page for the price, the login, and how it works. We do not announce one before people can use it.
          </p>
          <p>
            <Link href="/products" className={modernLink}>Our products</Link>
          </p>
        </div>
      </article>
    </CompanyFrame>
  );
}
