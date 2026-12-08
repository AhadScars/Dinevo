import Link from "next/link";
import { redirect } from "next/navigation";
import { CompanyFrame, modernPrimary, modernQuiet } from "@/components/company-site";
import { readEnv } from "@/lib/env";

export const metadata = {
  title: { absolute: "Scanora Digital" },
  description: "Scanora Digital. Where Scanner Meets Technology. Dinevo, our QR menu, is the product you can use today.",
};

const services = [
  ["A scan that opens the right thing", "A person points a phone at a code and sees what they came for. No app to install, and no account just to look."],
  ["Each product has its own page", "The price, the login, and how it works stay on that product. We list it when people can use it."],
  ["We open the account", "There is no public signup. Call us, tell us about the business, and we set up the account and the plan."],
];

const reasons = [
  ["The price is written down", "Dinevo is free for 3 days. Then it is ₹299 for 30 days, or ₹999 for a year."],
  ["One code for every table", "Print as many copies as you need. The same QR stays when you renew."],
  ["We move the menu in", "Send a photo, a PDF, or a list of dishes. We add them for free. You can edit them after that."],
  ["A person answers the phone", "Call +91 91409 80834 or +91 93355 36438. There is no ticket form."],
];

const work = [
  ["Dinevo", "Live", "A QR menu for restaurants. Guests scan, read the dishes, and order with the waiter.", "/dinevo", "Open Dinevo"],
  ["This website", "The company", "Scanora Digital, kept separate from the product. Who we are, the vision, and how to call.", "/who-we-are", "Who we are"],
  ["The next product", "Not for sale yet", "When it is ready, it gets its own page and its own price. Nothing else is listed until then.", "/products", "Our products"],
];

const sampleChips = [
  ["/categories/library/starters.jpg", "Starters"],
  ["/categories/library/main-course.jpg", "Main"],
  ["/categories/library/breads.jpg", "Breads"],
  ["/categories/library/drinks.jpg", "Drinks"],
];

export default async function HomePage() {
  const env = readEnv();
  if (!env.ok) redirect("/setup");

  return (
    <CompanyFrame>
      <section className="relative overflow-hidden">
        <div className="hero-scan" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-24">
        <div>
          <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">Scanora Digital</p>
          <h1 className="mt-3 max-w-xl font-display text-4xl leading-[1.05] tracking-tight text-[#0b1f44] sm:text-5xl md:text-6xl">
            Where Scanner <span className="hero-word">Meets</span> <span className="hero-word hero-word-late">Technology</span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-[#3d4d66]">
            Scanora Digital is the parent company. We make products that open when someone scans a code. Dinevo, a QR menu for restaurants, is the one you can use today.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className={modernPrimary}>
              Contact us
            </Link>
            <Link href="/dinevo" className={modernQuiet}>
              See Dinevo
            </Link>
          </div>
        </div>
        <aside className="rounded-[28px] border border-[#e5e7eb] bg-[#f4f7ff] px-8 py-10 shadow-[0_12px_32px_rgba(11,31,68,0.08)]">
          <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">The company</p>
          <p className="mt-3 font-display text-4xl leading-tight text-[#0b1f44]">Scan. Then the right page.</p>
          <ul className="mt-6 grid gap-4 text-sm leading-6 text-[#3d4d66]">
            <li>A guest should not need an account just to see what they came for.</li>
            <li>The product page holds the price and the login.</li>
            <li>This website stays the company.</li>
          </ul>
        </aside>
        </div>
      </section>

      <section className="border-t border-[#e5e7eb] bg-[#f4f7ff]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">Our services</p>
          <h2 className="mt-3 max-w-xl font-display text-3xl tracking-tight text-[#0b1f44] sm:text-4xl">What Scanora offers</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#3d4d66]">
            We build the product, open the account, and keep this website for the company.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {services.map(([title, text], index) => (
              <article key={title} className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-[0_8px_18px_rgba(11,31,68,0.06)]">
                <p className="text-xs tracking-[0.16em] text-[#5b6b80]">0{index + 1}</p>
                <h3 className="mt-2 font-display text-2xl text-[#0b1f44]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#3d4d66]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#e5e7eb]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1.05fr_0.95fr] md:py-20">
          <div>
            <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">Featured product</p>
            <h2 className="mt-3 font-display text-4xl tracking-tight text-[#0b1f44] sm:text-5xl">Dinevo</h2>
            <p className="mt-4 max-w-lg text-base leading-7 text-[#3d4d66]">
              One QR on every table. Guests read today’s dishes and tell the waiter. You change a price once, and every table sees it.
            </p>
            <dl className="mt-6 grid gap-3 text-sm leading-6 text-[#3d4d66]">
              <div className="rounded-2xl border border-[#e5e7eb] bg-white px-4 py-3">
                <dt className="font-semibold text-[#0b1f44]">Try it</dt>
                <dd>3 days free, then ₹299 for 30 days or ₹999 for a year.</dd>
              </div>
              <div className="rounded-2xl border border-[#e5e7eb] bg-white px-4 py-3">
                <dt className="font-semibold text-[#0b1f44]">Your menu</dt>
                <dd>We move the categories, names, and prices in for free.</dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/dinevo" className={modernPrimary}>
                Open Dinevo
              </Link>
              <Link href="/products" className={modernQuiet}>
                Our products
              </Link>
            </div>
          </div>
          <aside className="rounded-[28px] bg-[#0b1f44] p-3 text-white shadow-[0_16px_40px_rgba(11,31,68,0.18)]">
            <div className="rounded-[22px] bg-[#f4f7ff] px-4 py-5 text-[#0b1f44]">
              <p className="text-center font-[family-name:var(--font-menu)] text-3xl">Our Menu</p>
              <p className="text-center text-sm text-[#5b6b80]">A sample of what a guest sees.</p>
              <div className="mt-4 flex justify-between gap-2">
                {sampleChips.map(([src, name]) => (
                  <div key={name} className="w-16 text-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt="" className="mx-auto h-14 w-14 rounded-full border-2 border-white object-cover" />
                    <p className="mt-1 text-[11px] leading-tight">{name}</p>
                  </div>
                ))}
              </div>
              <ul className="mt-4 grid gap-2">
                <SampleDish name="Paneer Tikka" price="₹220" veg />
                <SampleDish name="Butter Chicken" price="₹320" veg={false} />
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-[#e5e7eb] bg-[#f4f7ff]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">Why choose us</p>
          <h2 className="mt-3 max-w-xl font-display text-3xl tracking-tight text-[#0b1f44] sm:text-4xl">Plain terms, before you start</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {reasons.map(([title, text]) => (
              <article key={title} className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-[0_8px_18px_rgba(11,31,68,0.06)]">
                <h3 className="font-display text-2xl text-[#0b1f44]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#3d4d66]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#e5e7eb]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">Portfolio</p>
          <h2 className="mt-3 max-w-xl font-display text-3xl tracking-tight text-[#0b1f44] sm:text-4xl">Projects and work</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#3d4d66]">
            What you can open today. We do not put a project here until there is a page for it.
          </p>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {work.map(([title, state, text, href, label]) => (
              <article key={title} className="flex flex-col rounded-[28px] border border-[#e5e7eb] bg-white p-6 shadow-[0_12px_32px_rgba(11,31,68,0.06)]">
                <p className="text-xs tracking-[0.16em] text-[#5b6b80] uppercase">{state}</p>
                <h3 className="mt-3 font-display text-3xl text-[#0b1f44]">{title}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-[#3d4d66]">{text}</p>
                <Link href={href} className={`${modernQuiet} mt-6 self-start`}>
                  {label}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#e5e7eb] bg-[#f4f7ff]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <div className="rounded-[28px] bg-[#0b1f44] px-6 py-10 text-white sm:px-10">
            <p className="text-xs tracking-[0.18em] text-[#9eb6ff] uppercase">Get in touch</p>
            <h2 className="mt-3 max-w-xl font-display text-3xl tracking-tight sm:text-4xl">Have something that should open with a scan?</h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-[#c9d4e8]">
              Call either number. If it is a restaurant menu, we can talk about Dinevo. If it is the next product, we will say when it is ready.
            </p>
            <div className="mt-6 flex flex-col gap-2 text-lg font-semibold sm:flex-row sm:gap-6">
              <a href="tel:+919140980834" className="text-white underline decoration-[#2f6bff] underline-offset-4">
                +91 91409 80834
              </a>
              <a href="tel:+919335536438" className="text-white underline decoration-[#2f6bff] underline-offset-4">
                +91 93355 36438
              </a>
            </div>
            <Link href="/contact" className={`${modernPrimary} mt-8`}>
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </CompanyFrame>
  );
}

function SampleDish({ name, price, veg }: { name: string; price: string; veg: boolean }) {
  const color = veg ? "#1b7a3a" : "#c62828";
  return (
    <li className="flex items-center justify-between gap-3 rounded-2xl bg-white px-3 py-3">
      <span className="flex min-w-0 items-center gap-2 text-sm font-bold">
        <span className="inline-grid h-3.5 w-3.5 shrink-0 place-items-center rounded-[3px] border bg-white" style={{ borderColor: color }} aria-label={veg ? "Veg" : "Non-veg"}>
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} />
        </span>
        <span className="truncate">{name}</span>
      </span>
      <span className="shrink-0 rounded-full bg-[#2f6bff] px-3 py-1 text-sm font-bold text-white">{price}</span>
    </li>
  );
}
