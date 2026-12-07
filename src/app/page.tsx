import Link from "next/link";
import { redirect } from "next/navigation";
import { CompanyFrame } from "@/components/company-site";

const homePrimary =
  "inline-flex items-center justify-center rounded-full bg-[#2f6bff] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1f5bef]";
const homeQuiet =
  "inline-flex items-center justify-center rounded-full border border-[#2f6bff] bg-white px-4 py-2 text-sm font-semibold text-[#0b1f44] hover:bg-[#f4f7ff]";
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
    <CompanyFrame tone="home">
      <section className="mx-auto grid max-w-6xl items-center gap-12 bg-white px-5 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-24">
        <div>
          <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">Scanora Digital</p>
          <h1 className="mt-3 max-w-xl font-display text-4xl leading-[1.05] tracking-tight text-[#0b1f44] sm:text-5xl md:text-6xl">
            Where Scanner Meets Technology
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-[#3d4d66]">
            Scanora Digital is the parent company. The products are not described on this page. Each one has its own site, and the list is on Our products.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/products" className={homePrimary}>
              Our products
            </Link>
            <Link href="/who-we-are" className={homeQuiet}>
              Who we are
            </Link>
          </div>
        </div>
        <aside className="rounded-[28px] border border-[#e5e7eb] bg-white px-8 py-10 shadow-[0_12px_32px_rgba(11,31,68,0.08)]">
          <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">The company</p>
          <p className="mt-3 font-display text-4xl leading-tight text-[#0b1f44]">One company. Separate products.</p>
          <p className="mt-4 text-sm leading-7 text-[#3d4d66]">
            This website is Scanora. A product keeps its own page, its own price, and its own account. We add it to the list when people can use it.
          </p>
          <Link href="/products" className={`${homePrimary} mt-8`}>
            See the list
          </Link>
        </aside>
      </section>
    </CompanyFrame>
  );
}
