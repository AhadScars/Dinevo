import Link from "next/link";
import { redirect } from "next/navigation";
import { Wordmark, primaryButton, quietButton } from "@/components/ui";
import { readEnv } from "@/lib/env";
import { getSession } from "@/lib/session";

export default async function HomePage() {
  const env = readEnv();
  if (!env.ok) redirect("/setup");
  const session = await getSession();
  if (session?.role === "admin") redirect("/admin");
  if (session?.role === "owner") redirect("/owner");

  return (
    <div className="min-h-full">
      <header className="border-b border-line bg-card">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4">
          <Wordmark />
          <div className="flex gap-2">
            <Link href="/login" className={quietButton}>
              Log in
            </Link>
            <Link href="/register" className={primaryButton}>
              Register
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-5xl items-center gap-12 px-5 py-14 md:grid-cols-2 md:py-20">
        <div>
          <p className="text-xs tracking-[0.18em] text-muted uppercase">DigiHub Solutions</p>
          <h1 className="mt-3 font-display text-5xl leading-tight tracking-tight">
            The menu for every table, behind one QR.
          </h1>
          <p className="mt-4 max-w-md text-base leading-7 text-muted">
            Owners register, you approve them, and a code goes on the table. Guests read the menu and tell the waiter. Nothing is ordered from the phone.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/login" className={primaryButton}>
              Log in
            </Link>
            <Link href="/register" className={quietButton}>
              Register a restaurant
            </Link>
          </div>
        </div>

        <aside className="rounded-lg border border-line bg-card shadow-[0_8px_24px_rgba(28,27,25,0.06)]">
          <div className="border-b border-line px-5 py-5">
            <p className="text-[11px] tracking-[0.18em] text-muted uppercase">Dinevo</p>
            <p className="mt-2 font-display text-3xl">Your restaurant</p>
            <p className="mt-2 text-sm text-muted">Name, address, and phone</p>
          </div>
          <ul className="px-5 py-2 text-sm">
            <li className="flex items-baseline justify-between gap-4 border-b border-line py-3">
              <span>
                <span className="mr-2 inline-block h-2 w-2 rounded-full bg-veg" />
                Paneer Tikka
              </span>
              <span className="tabular-nums">₹220</span>
            </li>
            <li className="flex items-baseline justify-between gap-4 border-b border-line py-3">
              <span>
                <span className="mr-2 inline-block h-2 w-2 rounded-full bg-nonveg" />
                Chicken Tikka
              </span>
              <span className="tabular-nums">₹280.50</span>
            </li>
            <li className="flex items-baseline justify-between gap-4 py-3">
              <span>
                <span className="mr-2 inline-block h-2 w-2 rounded-full bg-veg" />
                Dal Tadka
              </span>
              <span className="tabular-nums">₹160</span>
            </li>
          </ul>
          <p className="border-t border-line px-5 py-4 text-center text-xs text-muted">
            Tell your waiter. Orders are not placed here.
          </p>
        </aside>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto grid max-w-5xl gap-6 px-5 py-12 md:grid-cols-3">
          <div className="rounded-lg border border-line bg-card p-4">
            <p className="font-display text-2xl">1. Approve</p>
            <p className="mt-2 text-sm leading-6 text-muted">
              A new restaurant stays closed until a super admin marks it active and sets a plan.
            </p>
          </div>
          <div className="rounded-lg border border-line bg-card p-4">
            <p className="font-display text-2xl">2. Menu</p>
            <p className="mt-2 text-sm leading-6 text-muted">
              Categories, prices, and a veg or non-veg mark. A description is optional. Photos come later.
            </p>
          </div>
          <div className="rounded-lg border border-line bg-card p-4">
            <p className="font-display text-2xl">3. QR</p>
            <p className="mt-2 text-sm leading-6 text-muted">
              Approval creates one QR. Print that same code for every table. Another restaurant cannot open it.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
