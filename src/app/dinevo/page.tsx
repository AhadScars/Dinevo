import Link from "next/link";
import { redirect } from "next/navigation";
import { HomeNav, PhoneMenu } from "@/components/home-nav";
import { FaqList } from "@/components/faq-list";
import { PaperMenuScenes } from "@/components/paper-menu-scenes";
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
  ["01", "One QR", "Print it once. Put the same code on every table."],
  ["02", "Guests", "They scan, look through the dishes, and tell your waiter."],
  ["03", "Your plan", "3 days free, then 30 days or a year. The menu is open on those days."],
  ["04", "Prices", "Every dish shows its price in rupees. Change it once and every table sees it."],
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
    detail: "Use the full menu, and the QR, on a real table before you decide.",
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
    detail: "A full year. That is a little more than three months at the monthly price.",
    featured: true,
  },
];

const questions = [
  {
    question: "What happens to the paper menu?",
    answer: (
      <>
        <p>
          Paper tears, picks up stains, and gets a new price written over the old one. Guests all handle the same card, and the waiter has to find it and carry it to the next table. Dinevo keeps one menu on every phone. A price change updates every table, and nobody has to pass a card around.
        </p>
        <PaperMenuScenes />
      </>
    ),
  },
  { question: "Who is Dinevo for?", answer: "Restaurants that want one menu on every table. Your team updates the dishes. Guests only read and order with the waiter." },
  { question: "What does it cost?", answer: "Three days are free. Then it is ₹299 for 30 days, or ₹999 for a year. Scanora opens the account and starts the plan you choose." },
  { question: "Can you move my current menu?", answer: "Yes. Send a photo, a PDF, or a list of your dishes. We add the categories, names, and prices into your account for free. You can edit them any time after that." },
  { question: "What do guests see?", answer: "Your name, address, phone, and GSTIN, then the categories and prices. They tell the waiter what they would like." },
  { question: "How many QR codes do I get?", answer: "One. Print as many copies as you need. The code stays the same when you renew." },
  { question: "When can I change the menu?", answer: "Any day your plan is active. Outside those dates, guests see a short notice instead of the menu." },
  { question: "Are there dish photos?", answer: "Each category has a photo. A dish shows its name, price, a veg or non-veg mark, and a short note if you add one." },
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
    <div className="flex min-h-dvh flex-col bg-white text-[#0b1f44]">
      <header className="sticky top-0 z-20 border-b border-[#e5e7eb] bg-[#ffffff]/95 backdrop-blur">
        <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-5">
          <Wordmark compact href="/dinevo" mark="" />
          <HomeNav items={nav} className="hidden items-center gap-6 text-sm font-medium text-[#0b1f44] md:flex" />
          <div className="hidden items-center gap-4 md:flex">
            <Link href="/login" className={quietButton}>
              Log in
            </Link>
            <Link href="/talk-to-us" className={primaryButton}>
              Talk to us
            </Link>
          </div>
          <PhoneMenu items={nav} />
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 md:grid-cols-[1.1fr_0.9fr] md:py-20">
        <div>
          <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">A product of Scanora Digital</p>
          <h1 className="mt-3 max-w-xl font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            One QR. Every table. <span className="text-[#2f6bff]">Your menu.</span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-[#3d4d66]">
            Guests scan, see today’s dishes, and order with the waiter. You change prices from your phone. Try it free for 3 days.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/talk-to-us" className={primaryButton}>
              Talk to us
            </Link>
            <Link href="/login" className={quietButton}>
              Log in
            </Link>
          </div>
        </div>
        <SampleMenu />
      </section>

      <section id="product" className="scroll-mt-24 border-y border-[#e5e7eb] bg-[#f4f7ff]">
        <div className="mx-auto grid max-w-6xl gap-4 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(([number, title, text]) => (
            <article key={number} className="card-lift rounded-2xl border border-[#e5e7eb] bg-white p-5">
              <p className="text-xs tracking-[0.16em] text-[#5b6b80]">{number}</p>
              <h2 className="mt-2 font-display text-2xl">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-[#3d4d66]">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="how" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">How it works</p>
          <h2 className="mt-3 max-w-xl font-display text-3xl tracking-tight sm:text-4xl md:text-5xl">From the account to the table.</h2>
          <ol className="mt-10 grid gap-4">
            {steps.map(([title, text], index) => (
              <li key={title} className="card-lift grid gap-3 rounded-2xl border border-[#e5e7eb] bg-[#f4f7ff] p-5 sm:grid-cols-[4rem_1fr] sm:items-center">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-[#0b1f44] font-display text-xl text-[#9eb6ff]">
                  {index + 1}
                </span>
                <span>
                  <span className="block text-lg font-semibold text-[#0b1f44]">{title}</span>
                  <span className="mt-1 block max-w-3xl text-sm leading-6 text-[#3d4d66]">{text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="migration" className="scroll-mt-24 border-t border-[#e5e7eb] bg-[#f4f7ff]">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-20">
          <div>
            <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">Free menu move</p>
            <h2 className="mt-3 max-w-xl font-display text-3xl tracking-tight sm:text-4xl md:text-5xl">We add your menu for you.</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[#3d4d66]">
              Already have a menu on paper, in a PDF, or on your phone? Send it to us. We enter your categories, dish names, and prices into Dinevo. This move is free.
            </p>
          </div>
          <ul className="grid gap-3">
            {[
              ["Send what you have", "A photo of the card, a PDF, or a simple list is enough."],
              ["We type it in", "Categories, prices, and veg or non-veg marks go into your account."],
              ["You stay in charge", "After that, change a price or hide a dish yourself, any day your plan is active."],
            ].map(([title, text]) => (
              <li key={title} className="card-lift rounded-2xl border border-[#e5e7eb] bg-white p-5">
                <h3 className="font-semibold text-[#0b1f44]">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-[#3d4d66]">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#0b1f44] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-20">
          <div>
            <p className="text-xs tracking-[0.18em] text-[#9eb6ff] uppercase">For your guests</p>
            <h2 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl md:text-5xl">Guests read the menu. The waiter takes the order.</h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-[#c9d4e8]">
              The page shows your name, address, phone, and GSTIN. Guests open one category at a time. Each category has a photo, and each dish has a price. Veg and non-veg are marked in colour.
            </p>
            <ul className="mt-6 grid gap-3 text-sm leading-6">
              <li>The menu title is followed by “Fresh. Tasty. Served hot.”</li>
              <li>Guests tell the waiter what they would like.</li>
              <li>If the plan is not active, they see a short notice instead of the menu.</li>
            </ul>
          </div>
          <SampleMenu />
        </div>
      </section>

      <section id="pricing" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">Pricing</p>
          <h2 className="mt-3 max-w-xl font-display text-3xl tracking-tight sm:text-4xl md:text-5xl">Start with 3 free days.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#3d4d66]">
            Demo, monthly, and yearly all include the same menu and the same QR. Moving your current menu into Dinevo is free. Pay Scanora Digital when your account is ready. This page does not charge a card.
          </p>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {prices.map((plan) => (
              <article
                key={plan.name}
                className={`card-lift flex flex-col rounded-[28px] border p-6 ${plan.featured ? "border-[#2f6bff] bg-[#0b1f44] text-white" : "border-[#e5e7eb] bg-white"}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className={`text-lg font-semibold ${plan.featured ? "text-[#9eb6ff]" : "text-[#0b1f44]"}`}>{plan.name}</h3>
                  {plan.featured ? (
                    <span className="rounded-full bg-[#2f6bff] px-3 py-1 text-xs font-semibold text-white">Best value</span>
                  ) : null}
                </div>
                <p className="mt-4 font-display text-4xl tracking-tight sm:text-5xl">{plan.price}</p>
                <p className={`mt-1 text-sm ${plan.featured ? "text-[#c9d4e8]" : "text-[#5b6b80]"}`}>{plan.unit}</p>
                <p className={`mt-4 flex-1 text-sm leading-6 ${plan.featured ? "text-[#c9d4e8]" : "text-[#3d4d66]"}`}>{plan.detail}</p>
                <Link href="/talk-to-us" className={`${primaryButton} mt-6`}>
                  Talk to us
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="owners" className="scroll-mt-24 border-t border-[#e5e7eb]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">For restaurants</p>
          <h2 className="mt-3 max-w-xl font-display text-3xl tracking-tight sm:text-4xl md:text-5xl">Change the menu from your phone.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#3d4d66]">
            Sign in with your username. Categories, dishes, the QR, and the restaurant details are on the same account.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {ownerTools.map(([title, text]) => (
              <article key={title} className="card-lift rounded-2xl border border-[#e5e7eb] bg-white p-6">
                <h3 className="text-lg font-semibold text-[#0b1f44]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#3d4d66]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#e5e7eb] bg-[#f4f7ff]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[0.9fr_1.1fr] md:py-20">
          <div>
            <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">Why Dinevo</p>
            <h2 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl">No app. No cart.</h2>
            <p className="mt-4 text-sm leading-7 text-[#3d4d66]">
              Guests do not download anything. They do not build an order on the page. The menu is on the table, and the waiter writes it down.
            </p>
          </div>
          <ul className="grid gap-3">
            {[
              ["We open the account", "Then the QR is ready to print."],
              ["Same menu on every table", "Change a price once. The next scan shows the new one."],
              ["Renew without a new print", "The QR stays the same from the free days through the year."],
            ].map(([title, text]) => (
              <li key={title} className="card-lift rounded-2xl border border-[#e5e7eb] bg-white p-5">
                <h3 className="font-semibold text-[#0b1f44]">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-[#3d4d66]">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="questions" className="scroll-mt-24">
        <div className="mx-auto max-w-3xl px-5 py-16 md:py-20">
          <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">FAQ</p>
          <h2 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl">Common questions</h2>
          <div className="mt-8">
            <FaqList items={questions} />
          </div>
        </div>
      </section>

      <section className="px-5 pb-16">
        <div className="card-lift mx-auto max-w-6xl rounded-[28px] bg-[#0b1f44] px-6 py-12 text-center text-white md:px-12">
          <h2 className="font-display text-3xl tracking-tight sm:text-4xl md:text-5xl">Put one QR on your tables.</h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#c9d4e8]">
            The first 3 days are free. We open the account, you print the QR, and guests order with the waiter.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/talk-to-us" className={primaryButton}>
              Talk to us
            </Link>
            <Link href="/login" className="inline-flex items-center justify-center rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white">
              Log in
            </Link>
          </div>
        </div>
      </section>

      <footer className="bg-[#0b1f44] text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-[family-name:var(--font-menu)] text-3xl">Dinevo</p>
            <p className="mt-1 text-sm text-[#c9d4e8]">Dinevo by Scanora Digital</p>
            <Link href="/" className="mt-2 inline-block text-sm font-medium text-white">
              Scanora Digital
            </Link>
          </div>
          <div className="flex gap-4 text-sm font-medium text-white">
            <Link href="/login">Log in</Link>
            <Link href="/talk-to-us">Talk to us</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function SampleMenu() {
  return (
    <aside className="card-lift mx-auto w-full max-w-sm overflow-hidden rounded-[28px] border border-[#e5e7eb] bg-[#f4f7ff] text-[#0b1f44] shadow-[0_16px_40px_rgba(11,31,68,0.16)]">
      <div className="bg-[#0b1f44] px-6 pt-7 pb-6 text-center text-white">
        <p className="text-[11px] tracking-[0.16em] text-[#9eb6ff] uppercase">Preview</p>
        <p className="mt-2 font-[family-name:var(--font-menu)] text-4xl leading-none">The Tandoor Room</p>
        <p className="mt-3 text-sm">MG Road · 98765 00000</p>
      </div>
      <svg viewBox="0 0 360 40" preserveAspectRatio="none" className="block h-8 w-full" aria-hidden>
        <path fill="#0b1f44" d="M0 0H360V8C270 0 90 0 0 8Z" />
        <path fill="#2f6bff" d="M0 8C90 0 270 0 360 8V22C270 10 90 10 0 22Z" />
        <path fill="#f4f7ff" d="M0 22C90 10 270 10 360 22V40H0Z" />
      </svg>
      <div className="px-5 pb-5">
        <p className="text-center font-[family-name:var(--font-menu)] text-3xl text-[#0b1f44]">Our Menu</p>
        <p className="text-center text-sm text-[#5b6b80]">Fresh. Tasty. Served hot.</p>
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
        <p className="mt-4 text-center text-xs leading-5 text-[#5b6b80]">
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
      <span className="rounded-full bg-[#2f6bff] px-3 py-1 font-display text-sm font-bold text-white">{price}</span>
    </li>
  );
}
