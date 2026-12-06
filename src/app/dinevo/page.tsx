import Link from "next/link";
import { redirect } from "next/navigation";
import { HomeNav, PhoneMenu } from "@/components/home-nav";
import { Wordmark, primaryButton, quietButton } from "@/components/ui";
import { readEnv } from "@/lib/env";
import { getSession } from "@/lib/session";

export const metadata = {
  title: "QR menus for restaurants",
  description:
    "One QR for every table. Guests read your menu and order with the waiter. Try Dinevo free for 3 days.",
};

const nav = [
  { href: "#product", label: "Features" },
  { href: "#how", label: "How it works" },
  { href: "#migration", label: "Free setup" },
  { href: "#pricing", label: "Pricing" },
  { href: "#owners", label: "For restaurants" },
  { href: "#questions", label: "FAQ" },
];

const facts = [
  ["01", "One QR", "Print it once and place the same code on every table."],
  ["02", "Easy for guests", "They scan, browse the dishes, and order with your waiter."],
  ["03", "Your plan", "The menu stays open for the days you choose, from a 3-day trial to a full year."],
  ["04", "Clear prices", "Every dish shows its price in rupees, easy to read at the table."],
];

const steps = [
  ["Tell us about your restaurant", "Share the name, address, phone, and a username. We open the account for you."],
  ["Your QR is ready", "As soon as the account is active, you get one menu code to print."],
  ["Add today’s menu", "Create categories, set prices, and mark veg or non-veg. Hide a dish when it runs out."],
  ["Put it on the table", "Use the same print everywhere. Renewing your plan keeps that code."],
  ["Guests scan and order", "They browse one category at a time and tell the waiter what they would like."],
];

const ownerTools = [
  ["Categories", "Group the menu the way your kitchen works, each with its own photo."],
  ["Dishes", "Add a name and a price. A short description is there when you want it."],
  ["Sold out for today", "Hide a dish in one tap. It leaves the guest menu and stays saved for tomorrow."],
  ["Print anytime", "Open your QR, copy the link, or print another card for a new table."],
];

const prices = [
  {
    name: "Demo",
    price: "Free",
    unit: "for 3 days",
    detail: "Use the full menu and your QR on a real table before you decide.",
    featured: false,
  },
  {
    name: "Monthly",
    price: "₹299",
    unit: "for 30 days",
    detail: "Keep the same menu and the same QR. Renew when the month ends.",
    featured: false,
  },
  {
    name: "Yearly",
    price: "₹999",
    unit: "for 365 days",
    detail: "A full year, for a little more than three months on the monthly plan.",
    featured: true,
  },
];

const questions = [
  ["Who is Dinevo for?", "Restaurants that want one menu on every table. Your team updates the dishes. Guests only read and order with the waiter."],
  ["What does it cost?", "Three days are free. Then it is ₹299 for 30 days, or ₹999 for a year. Register, and we start the plan you choose."],
  ["Can you move my current menu?", "Yes. Send a photo, a PDF, or a list of your dishes. We add the categories, names, and prices into your account for free. You can edit them any time after that."],
  ["What do guests see?", "Your name, address, phone, and GSTIN, then the categories and prices. They tell the waiter what they would like."],
  ["How many QR codes do I get?", "One. Print as many copies as you need. The code stays the same when you renew."],
  ["When can I change the menu?", "Any day your plan is active. Outside those dates, guests see a short notice instead of the menu."],
  ["Are there dish photos?", "Each category has a photo. A dish shows its name, price, a veg or non-veg mark, and a short note if you add one."],
];

const sampleChips = [
  ["/categories/library/starters.jpg", "Starters"],
  ["/categories/library/main-course.jpg", "Main"],
  ["/categories/library/breads.jpg", "Breads"],
  ["/categories/library/drinks.jpg", "Drinks"],
];

export default async function DinevoPage() {
  const env = readEnv();
  if (!env.ok) redirect("/setup");
  const session = await getSession();
  if (session?.role === "admin") redirect("/admin");
  if (session?.role === "owner") redirect("/owner");

  return (
    <div className="min-h-full bg-[#fff1d2] text-[#2c2118]">
      <header className="sticky top-0 z-20 border-b border-[#f0d7a8] bg-[#fff1d2]/95 backdrop-blur">
        <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-5">
          <Wordmark compact href="/dinevo" />
          <HomeNav items={nav} className="hidden items-center gap-6 text-sm font-medium text-[#7a1530] md:flex" />
          <div className="hidden items-center gap-4 md:flex">
            <Link href="/" className="text-sm font-medium text-[#7a1530]">
              Scanora
            </Link>
            <Link href="/login" className={quietButton}>
              Log in
            </Link>
            <Link href="/register" className={primaryButton}>
              Register
            </Link>
          </div>
          <PhoneMenu items={nav} />
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 md:grid-cols-[1.1fr_0.9fr] md:py-20">
        <div>
          <p className="text-xs tracking-[0.18em] text-[#8a6a62] uppercase">A product of Scanora Digital</p>
          <h1 className="mt-3 max-w-xl font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            One QR. Every table. Your menu.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-[#5c3a32]">
            Guests scan, see today’s dishes, and order with the waiter. You change prices from your phone. Try it free for 3 days.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/register" className={primaryButton}>
              Start free for 3 days
            </Link>
            <Link href="/login" className={quietButton}>
              Log in
            </Link>
          </div>
        </div>
        <SampleMenu />
      </section>

      <section id="product" className="scroll-mt-24 border-y border-[#f0d7a8] bg-[#fff6e8]">
        <div className="mx-auto grid max-w-6xl gap-4 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(([number, title, text]) => (
            <article key={number} className="rounded-2xl border border-[#f3e0b8] bg-white p-5">
              <p className="text-xs tracking-[0.16em] text-[#8a6a62]">{number}</p>
              <h2 className="mt-2 font-display text-2xl">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-[#5c3a32]">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="how" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-xs tracking-[0.18em] text-[#8a6a62] uppercase">How it works</p>
          <h2 className="mt-3 max-w-xl font-display text-3xl tracking-tight sm:text-4xl md:text-5xl">From sign-up to a code on the table.</h2>
          <ol className="mt-10 grid gap-4">
            {steps.map(([title, text], index) => (
              <li key={title} className="grid gap-3 rounded-2xl border border-[#f3e0b8] bg-[#fff6e8] p-5 sm:grid-cols-[4rem_1fr] sm:items-center">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-[#7a1530] font-display text-xl text-[#ffd54a]">
                  {index + 1}
                </span>
                <span>
                  <span className="block text-lg font-semibold text-[#7a1530]">{title}</span>
                  <span className="mt-1 block max-w-3xl text-sm leading-6 text-[#5c3a32]">{text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="migration" className="scroll-mt-24 border-t border-[#f0d7a8] bg-[#fff6e8]">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-20">
          <div>
            <p className="text-xs tracking-[0.18em] text-[#8a6a62] uppercase">Free menu move</p>
            <h2 className="mt-3 max-w-xl font-display text-3xl tracking-tight sm:text-4xl md:text-5xl">We add your menu for you.</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[#5c3a32]">
              Already have a menu on paper, in a PDF, or on your phone? Send it to us. We enter your categories, dish names, and prices into Dinevo. This move is free.
            </p>
          </div>
          <ul className="grid gap-3">
            {[
              ["Send what you have", "A photo of the card, a PDF, or a simple list is enough."],
              ["We type it in", "Categories, prices, and veg or non-veg marks go into your account."],
              ["You stay in charge", "After that, change a price or hide a dish yourself, any day your plan is active."],
            ].map(([title, text]) => (
              <li key={title} className="rounded-2xl border border-[#f3e0b8] bg-white p-5">
                <h3 className="font-semibold text-[#7a1530]">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-[#5c3a32]">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#7a1530] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-20">
          <div>
            <p className="text-xs tracking-[0.18em] text-[#ffd54a] uppercase">For your guests</p>
            <h2 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl md:text-5xl">A beautiful menu. The order stays with the waiter.</h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-[#f6d7c8]">
              Your name, address, phone, and GSTIN welcome the guest. They browse one category at a time, with a photo and a price that is easy to see. Veg and non-veg are marked in colour.
            </p>
            <ul className="mt-6 grid gap-3 text-sm leading-6">
              <li>“Fresh. Tasty. Served hot.” sits under the menu title.</li>
              <li>Guests tell the waiter what they would like.</li>
              <li>When a plan is paused, the page shows a short, polite notice.</li>
            </ul>
          </div>
          <SampleMenu />
        </div>
      </section>

      <section id="pricing" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-xs tracking-[0.18em] text-[#8a6a62] uppercase">Pricing</p>
          <h2 className="mt-3 max-w-xl font-display text-3xl tracking-tight sm:text-4xl md:text-5xl">Three days on us.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#5c3a32]">
            Demo, monthly, and yearly all include the same menu and the same QR. Moving your current menu into Dinevo is free. Pay Scanora Digital when your account is ready. This page does not charge a card.
          </p>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {prices.map((plan) => (
              <article
                key={plan.name}
                className={`flex flex-col rounded-[28px] border p-6 ${plan.featured ? "border-[#ffd54a] bg-[#7a1530] text-white" : "border-[#f3e0b8] bg-white"}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className={`text-lg font-semibold ${plan.featured ? "text-[#ffd54a]" : "text-[#7a1530]"}`}>{plan.name}</h3>
                  {plan.featured ? (
                    <span className="rounded-full bg-[#ffd54a] px-3 py-1 text-xs font-semibold text-[#6e1228]">Best value</span>
                  ) : null}
                </div>
                <p className="mt-4 font-display text-4xl tracking-tight sm:text-5xl">{plan.price}</p>
                <p className={`mt-1 text-sm ${plan.featured ? "text-[#f6d7c8]" : "text-[#8a6a62]"}`}>{plan.unit}</p>
                <p className={`mt-4 flex-1 text-sm leading-6 ${plan.featured ? "text-[#f6d7c8]" : "text-[#5c3a32]"}`}>{plan.detail}</p>
                <Link href="/register" className={`${primaryButton} mt-6`}>
                  Register
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="owners" className="scroll-mt-24 border-t border-[#f0d7a8]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-xs tracking-[0.18em] text-[#8a6a62] uppercase">For restaurants</p>
          <h2 className="mt-3 max-w-xl font-display text-3xl tracking-tight sm:text-4xl md:text-5xl">Update the menu between services.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#5c3a32]">
            Sign in with your username. Categories, dishes, your QR, and your restaurant details are together in one place.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {ownerTools.map(([title, text]) => (
              <article key={title} className="rounded-2xl border border-[#f3e0b8] bg-white p-6">
                <h3 className="text-lg font-semibold text-[#7a1530]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#5c3a32]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#f0d7a8] bg-[#fff6e8]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[0.9fr_1.1fr] md:py-20">
          <div>
            <p className="text-xs tracking-[0.18em] text-[#8a6a62] uppercase">Why Dinevo</p>
            <h2 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl">Built for a busy service.</h2>
            <p className="mt-4 text-sm leading-7 text-[#5c3a32]">
              No app for the guest to download. No order basket. Just your menu, on the table, ready before the lunch rush.
            </p>
          </div>
          <ul className="grid gap-3">
            {[
              ["Ready when you are", "Register today. We activate the account and your QR is ready to print."],
              ["One code for the floor", "Every table shows the same menu. Change a price once and every scan sees it."],
              ["Renew without a new print", "Your QR stays the same from the free trial through the year."],
            ].map(([title, text]) => (
              <li key={title} className="rounded-2xl border border-[#f3e0b8] bg-white p-5">
                <h3 className="font-semibold text-[#7a1530]">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-[#5c3a32]">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="questions" className="scroll-mt-24">
        <div className="mx-auto max-w-3xl px-5 py-16 md:py-20">
          <p className="text-xs tracking-[0.18em] text-[#8a6a62] uppercase">FAQ</p>
          <h2 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl">Questions, answered.</h2>
          <div className="mt-8 divide-y divide-[#f0d7a8] border-y border-[#f0d7a8]">
            {questions.map(([title, text]) => (
              <details key={title} className="group py-4">
                <summary className="cursor-pointer list-none text-base font-semibold text-[#7a1530] [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center justify-between gap-4">
                    {title}
                    <span className="inline-block text-[#7a1530] transition-transform group-open:rotate-45" aria-hidden>
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-[#5c3a32]">{text}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-16">
        <div className="mx-auto max-w-6xl rounded-[28px] bg-[#7a1530] px-6 py-12 text-center text-white md:px-12">
          <h2 className="font-display text-3xl tracking-tight sm:text-4xl md:text-5xl">Put your menu on every table.</h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#f6d7c8]">
            Start with 3 free days. We activate your account, you print the QR, and your guests order with the waiter.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/register" className={primaryButton}>
              Start free for 3 days
            </Link>
            <Link href="/login" className="inline-flex items-center justify-center rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white">
              Log in
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#f0d7a8]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-[family-name:var(--font-menu)] text-3xl text-[#7a1530]">Dinevo</p>
            <p className="mt-1 text-sm text-[#5c3a32]">Dinevo by Scanora Digital</p>
            <Link href="/" className="mt-2 inline-block text-sm font-medium text-[#7a1530]">
              Scanora Digital
            </Link>
          </div>
          <div className="flex gap-4 text-sm font-medium text-[#7a1530]">
            <Link href="/login">Log in</Link>
            <Link href="/register">Register</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function SampleMenu() {
  return (
    <aside className="mx-auto w-full max-w-sm overflow-hidden rounded-[28px] border border-[#f3e0b8] bg-[#fff6e8] text-[#2c2118] shadow-[0_16px_40px_rgba(122,21,48,0.16)]">
      <div className="bg-[#7a1530] px-6 pt-7 pb-6 text-center text-white">
        <p className="text-[11px] tracking-[0.16em] text-[#ffd54a] uppercase">Preview</p>
        <p className="mt-2 font-[family-name:var(--font-menu)] text-4xl leading-none">The Tandoor Room</p>
        <p className="mt-3 text-sm">MG Road · 98765 00000</p>
      </div>
      <svg viewBox="0 0 360 40" preserveAspectRatio="none" className="block h-8 w-full" aria-hidden>
        <path fill="#7a1530" d="M0 0H360V8C270 0 90 0 0 8Z" />
        <path fill="#ffd54a" d="M0 8C90 0 270 0 360 8V22C270 10 90 10 0 22Z" />
        <path fill="#fff6e8" d="M0 22C90 10 270 10 360 22V40H0Z" />
      </svg>
      <div className="px-5 pb-5">
        <p className="text-center font-[family-name:var(--font-menu)] text-3xl text-[#7a1530]">Our Menu</p>
        <p className="text-center text-sm text-[#8a6a62]">Fresh. Tasty. Served hot.</p>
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
        <p className="mt-4 text-center text-xs leading-5 text-[#8a6a62]">
          Please tell your waiter what you would like. Orders are not placed from this page.
        </p>
      </div>
    </aside>
  );
}

function SampleDish({ name, price, veg }: { name: string; price: string; veg: boolean }) {
  const color = veg ? "#1b7a3a" : "#c62828";
  return (
    <li className="flex items-center justify-between gap-3 rounded-2xl bg-white px-3 py-3">
      <span className="flex items-center gap-2 text-sm font-bold">
        <span
          className="inline-grid h-3.5 w-3.5 place-items-center rounded-[3px] border bg-white"
          style={{ borderColor: color }}
          aria-label={veg ? "Veg" : "Non-veg"}
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} />
        </span>
        {name}
      </span>
      <span className="rounded-full bg-[#ffd54a] px-3 py-1 font-display text-sm font-bold text-[#6e1228]">{price}</span>
    </li>
  );
}
