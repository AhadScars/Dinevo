import Link from "next/link";
import { redirect } from "next/navigation";
import { CompanyFrame } from "@/components/company-site";
import { primaryButton, quietButton } from "@/components/ui";
import { readEnv } from "@/lib/env";
import { getSession } from "@/lib/session";

export const metadata = {
  title: { absolute: "Scanora Digital" },
  description: "Scanora Digital. Where Scanner Meets Technology.",
};

export default async function HomePage() {
  const env = readEnv();
  if (!env.ok) redirect("/setup");
  const session = await getSession();
  if (session?.role === "admin") redirect("/admin");
  if (session?.role === "owner") redirect("/owner");

  return (
    <CompanyFrame>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-24">
        <div>
          <p className="text-xs tracking-[0.18em] text-[#8a6a62] uppercase">Scanora Digital</p>
          <h1 className="mt-3 max-w-xl font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            Where Scanner Meets Technology
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-[#5c3a32]">
            Scanora Digital is the parent company. The products are not described on this page. Each one has its own site, and the list is on Our products.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/products" className={primaryButton}>
              Our products
            </Link>
            <Link href="/who-we-are" className={quietButton}>
              Who we are
            </Link>
          </div>
        </div>
        <aside className="rounded-[28px] bg-[#7a1530] px-8 py-10 text-white shadow-[0_16px_40px_rgba(122,21,48,0.16)]">
          <p className="text-xs tracking-[0.18em] text-[#ffd54a] uppercase">The company</p>
          <p className="mt-3 font-display text-4xl leading-tight">One company. Separate products.</p>
          <p className="mt-4 text-sm leading-7 text-[#f6d7c8]">
            This website is Scanora. A product keeps its own page, its own price, and its own account. We add it to the list when people can use it.
          </p>
          <Link href="/products" className={`${primaryButton} mt-8`}>
            See the list
          </Link>
        </aside>
      </section>

    </CompanyFrame>
  );
}
