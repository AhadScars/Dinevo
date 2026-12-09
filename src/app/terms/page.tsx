import Link from "next/link";
import { CompanyFrame, modernLink } from "@/components/company-site";

export const metadata = {
  title: { absolute: "Terms · Scanora Digital" },
  description: "The company pages describe Scanora Digital. Each product keeps its own price, login, and instructions.",
};

export default function TermsPage() {
  return (
    <CompanyFrame>
      <article className="mx-auto max-w-3xl px-5 py-14 md:py-20">
        <p className="page-kicker text-xs tracking-[0.18em] text-[#5b6b80] uppercase">Terms</p>
        <h1 className="mt-3 font-display text-4xl tracking-tight text-[#0b1f44] sm:text-5xl">How this website is used</h1>
        <div className="mt-6 grid gap-4 text-base leading-7 text-[#3d4d66]">
          <p>These pages describe Scanora Digital, the company. The price, the login, and the instructions for a product stay on that product&apos;s own page.</p>
          <p>Use of a product follows what its page says. The words and the design on this website belong to Scanora Digital.</p>
          <p>If something here is unclear, call us on the <Link href="/contact" className={modernLink}>Contact us</Link> page.</p>
        </div>
      </article>
    </CompanyFrame>
  );
}
