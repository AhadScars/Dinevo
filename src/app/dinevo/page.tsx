import Link from "next/link";
import { redirect } from "next/navigation";
import { HomeNav, PhoneMenu } from "@/components/home-nav";
import { DinevoPreview } from "@/components/dinevo-preview";
import { FaqList } from "@/components/faq-list";
import { PaperMenuScenes } from "@/components/paper-menu-scenes";
import { CardRings, SoftDots } from "@/components/navy-motion";
import { Wordmark, primaryButton, quietButton } from "@/components/ui";
import { readEnv } from "@/lib/env";
import { getSession } from "@/lib/session";

export const metadata = {
  title: "QR menus for restaurants",
  description:
    "One QR for every table. Guests read your menu and order with the waiter. ₹199 a month or ₹1999 a year without NFC. ₹299 a month or ₹2999 a year with NFC.",
};

const nav = [
  { href: "#product", label: "Features" },
  { href: "#how", label: "How it works" },
  { href: "#migration", label: "Free setup" },
  { href: "#nfc", label: "NFC" },
  { href: "#pricing", label: "Pricing" },
  { href: "#owners", label: "For restaurants" },
  { href: "#questions", label: "FAQ" },
];

const facts = [
  ["01", "One QR Code", "Print your QR code once and place the same code on every restaurant table."],
  ["02", "Guests Scan", "Customers scan the QR code, browse the dishes, and explore the menu on their phones."],
  ["03", "You Manage", "Update your dishes and prices from your restaurant account."],
  ["04", "Waiter Takes Orders", "Guests tell the waiter what they want. Your existing ordering process stays familiar."],
];

const steps = [
  ["Tell Us About Your Restaurant", "Share your restaurant name, address, phone number, and preferred username with our team."],
  ["Your QR Is Ready", "Once your account is activated, we provide your unique digital menu QR code."],
  ["Add Your Menu", "Create categories, add dish names, set prices, and mark items as vegetarian or non-vegetarian."],
  ["Put It On Every Table", "Print your QR code and place it on your restaurant tables. You can use the same QR code throughout your subscription."],
  ["Guests Scan And Order", "Your guests browse the digital menu and tell the waiter what they would like to order."],
];

const ownerTools = [
  ["Category Images", "Add a photo to each menu category to make your digital menu more visually appealing and easier to explore."],
  ["Dish Management", "Add dish names, prices, an optional description, and a vegetarian or non-vegetarian mark. Individual dishes do not have photos."],
  ["Sold Out For Today", "Hide unavailable dishes from the guest menu. Bring them back when they are available."],
  ["QR Management", "Open your QR code, copy the menu link, or print more copies of the same code."],
  ["Restaurant Details", "Update the restaurant name, address, phone, and GSTIN from the same account."],
];

const reasons = [
  "No app installation required for guests.",
  "One QR code for every table.",
  "Change prices in one place.",
  "Same QR throughout renewals.",
  "Free existing menu migration.",
  "Orders continue through your waiter.",
];

const nfcBenefits = [
  ["Tap To Open", "A guest holds their phone near the tag on the table. The menu opens. They do not have to open the camera and line up a code."],
  ["Easier In Low Light", "A dim table or a busy hand does not have to frame a printed QR. A tap is enough."],
  ["The Same Menu", "The tag opens the same Dinevo page as the QR. You still have one menu, and one place to change a price."],
  ["The Waiter Still Takes The Order", "NFC does not add a cart or a payment. Guests read the menu and tell the waiter what they would like."],
];

const prices = [
  {
    name: "Without NFC",
    price: "₹199",
    unit: "a month · 30 days",
    year: "₹1999",
    yearUnit: "a year · 365 days",
    points: ["Digital menu and one QR", "Menu management", "Free menu migration", "Same QR when you renew"],
    featured: false,
  },
  {
    name: "With NFC",
    price: "₹299",
    unit: "a month · 30 days",
    year: "₹2999",
    yearUnit: "a year · 365 days",
    points: ["Everything in the without-NFC plan", "NFC tags for your tables", "Guests tap to open the same menu", "Same QR when you renew"],
    featured: true,
  },
];

const questions = [
  {
    question: "What happens to my paper menu?",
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
  { question: "What does Dinevo cost?", answer: "Without NFC: ₹199 for 30 days, or ₹1999 for 365 days. With NFC: ₹299 for 30 days, or ₹2999 for 365 days. Scanora Digital opens the account and starts the plan you choose. No card payment is collected on this page." },
  { question: "What does NFC add?", answer: "Guests can tap a tag on the table to open the same menu, instead of scanning the QR with the camera. The waiter still takes the order. NFC is included in the ₹299 month and the ₹2999 year." },
  { question: "Can you move my current menu?", answer: "Yes. Send a photo, a PDF, or a list of your dishes. We add the categories, names, and prices into your account for free. You can edit them any time after that." },
  { question: "What do guests see?", answer: "Your restaurant name, address, phone, and GSTIN, then one category at a time. Each category can have a photo. Each dish shows its name, price, an optional description, and a veg or non-veg mark." },
  { question: "How many QR codes do I get?", answer: "One. Print as many copies as you need. The code stays the same when you renew." },
  { question: "When can I change the menu?", answer: "On any day the account is active and today falls inside the plan dates. Outside those dates, guests see a short notice instead of the menu." },
  { question: "Are dish photos available?", answer: "Dinevo supports images for menu categories. Individual dish photos are currently not available." },
  { question: "Do customers order through the QR code?", answer: "No. Guests read the menu and tell the waiter what they would like. Orders are not placed from the page, and there is no cart." },
  { question: "What happens when my plan expires?", answer: "Guests see “This menu is not available right now.” The same QR opens the menu again when the plan is active." },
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
          <div className="min-w-0 leading-none">
            <Wordmark compact href="/dinevo" mark="" />
            <p className="mt-1 text-[11px] font-semibold tracking-wide text-[#5b6b80]">By Scanora Digital</p>
          </div>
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
          <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">QR menus for restaurants</p>
          <p className="mt-3 text-sm font-semibold text-[#2f6bff]">A product of Scanora Digital</p>
          <h1 className="mt-3 max-w-xl font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            One QR. Every Table. <span className="end-gradient">Your Menu.</span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-[#3d4d66]">
            Guests scan, explore your dishes, and order with the waiter. You manage your restaurant menu and update prices directly from your phone.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {["₹199 or ₹299 a month", "No app required", "Free menu setup"].map((item) => (
              <li key={item} className="rounded-full border border-[#c5d4f5] bg-[#f4f7ff] px-3 py-1 text-xs font-semibold text-[#0b1f44]">
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/talk-to-us" className={primaryButton}>
              Talk to us
            </Link>
            <Link href="/login" className={quietButton}>
              Log in
            </Link>
          </div>
        </div>
        <DinevoPreview group="hero-preview" />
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
          <h2 className="mt-3 max-w-xl font-display text-3xl tracking-tight sm:text-4xl md:text-5xl">From The Account To The Table.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#3d4d66]">
            Getting started with Dinevo is simple. We help you set up your restaurant account, prepare your menu, and get your QR code ready.
          </p>
          <ol className="mt-10 grid gap-4">
            {steps.map(([title, text], index) => (
              <li key={title} className="card-lift grid gap-3 rounded-2xl border border-[#e5e7eb] bg-[#f4f7ff] p-5 sm:grid-cols-[4rem_1fr] sm:items-center">
                <span className="navy-pulse grid h-12 w-12 place-items-center rounded-full bg-[#0b1f44] font-display text-xl text-[#9eb6ff]">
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
            <p className="inline-flex rounded-full bg-[#2f6bff] px-3 py-1 text-xs font-semibold tracking-wide text-white uppercase">Free menu migration</p>
            <h2 className="mt-4 max-w-xl font-display text-3xl tracking-tight sm:text-4xl md:text-5xl">Already Have A Menu? We&apos;ll Move It For Free.</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[#3d4d66]">
              There is no extra setup charge to move your paper menu, a PDF, or a menu saved on your phone into Dinevo.
            </p>
          </div>
          <ul className="grid gap-3">
            {[
              ["1. Send What You Have", "Share a photo of your menu, a PDF, or a simple list of dishes and prices."],
              ["2. We Enter Your Menu", "Our team adds your categories, dish names, prices, and veg or non-veg markings."],
              ["3. You Stay In Control", "Once your menu is ready, you can manage prices and availability through your account."],
            ].map(([title, text]) => (
              <li key={title} className="card-lift rounded-2xl border border-[#e5e7eb] bg-white p-5">
                <h3 className="font-semibold text-[#0b1f44]">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-[#3d4d66]">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="has-card-rings bg-[#0b1f44] text-white">
        <CardRings />
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-20">
          <div>
            <p className="text-xs tracking-[0.18em] text-[#9eb6ff] uppercase">For your guests</p>
            <h2 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl md:text-5xl">Guests Read The Menu. The Waiter Takes The Order.</h2>
            <p className="mt-4 text-sm font-semibold text-[#9eb6ff]">A simple and organized menu experience.</p>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[#c9d4e8]">
              Dinevo makes menu browsing simple for restaurant guests. When a customer scans the QR code, they can view your restaurant name, address, phone, and GSTIN, along with the menu. Guests browse one category at a time, each with its own photo. Each dish shows its name, price, an optional description, and a vegetarian or non-vegetarian mark. Individual dish photos are not shown.
            </p>
            <ul className="mt-6 grid gap-3 text-sm leading-6">
              <li>Customers tell the waiter what they would like. There is no cart and no payment on the page.</li>
              <li>If the subscription is not active, visitors see a notice instead of the menu.</li>
            </ul>
          </div>
          <DinevoPreview group="guest-preview" />
        </div>
      </section>

      <section id="nfc" className="scroll-mt-24 border-t border-[#e5e7eb]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">NFC</p>
          <h2 className="mt-3 max-w-xl font-display text-3xl tracking-tight sm:text-4xl md:text-5xl">Tap The Table. The Menu Opens.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#3d4d66]">
            NFC is a small tag on the table. A guest holds their phone against it and the Dinevo menu opens. The QR stays on the table too. NFC is included on the ₹299 month and the ₹2999 year.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {nfcBenefits.map(([title, text]) => (
              <article key={title} className="card-lift rounded-2xl border border-[#e5e7eb] bg-white p-6">
                <h3 className="text-lg font-semibold text-[#0b1f44]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#3d4d66]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="scroll-mt-24 border-t border-[#e5e7eb] bg-[#f4f7ff]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">Pricing</p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl tracking-tight sm:text-4xl md:text-5xl">₹199 Or ₹299 A Month. ₹1999 Or ₹2999 A Year.</h2>
          <p className="mt-2 font-display text-2xl text-[#0b1f44]">Without NFC, or with NFC.</p>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#3d4d66]">
            Both plans include the digital menu, one QR, and free menu migration. NFC tags are on the ₹299 month and the ₹2999 year, so guests can tap to open the same menu. A month is 30 days. A year is 365 days. Payment is made to Scanora Digital when your account is ready. No card payment is collected through this page.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {prices.map((plan) => (
              <article
                key={plan.name}
                className={`card-lift flex flex-col rounded-[28px] border p-6 ${plan.featured ? "navy-sheen has-soft-dots border-[#2f6bff] bg-[#0b1f44] text-white" : "border-[#e5e7eb] bg-white"}`}
              >
                {plan.featured ? <SoftDots /> : null}
                <div className="relative z-10 flex items-center justify-between gap-3">
                  <h3 className={`text-lg font-semibold ${plan.featured ? "text-[#9eb6ff]" : "text-[#0b1f44]"}`}>{plan.name}</h3>
                  {plan.featured ? (
                    <span className="rounded-full bg-[#2f6bff] px-3 py-1 text-xs font-semibold text-white">Includes NFC</span>
                  ) : null}
                </div>
                <p className="relative z-10 mt-4 font-display text-4xl tracking-tight sm:text-5xl">{plan.price}</p>
                <p className={`relative z-10 mt-1 text-sm ${plan.featured ? "text-[#c9d4e8]" : "text-[#5b6b80]"}`}>{plan.unit}</p>
                <p className="relative z-10 mt-4 font-display text-3xl tracking-tight">{plan.year}</p>
                <p className={`relative z-10 mt-1 text-sm ${plan.featured ? "text-[#c9d4e8]" : "text-[#5b6b80]"}`}>{plan.yearUnit}</p>
                <ul className={`relative z-10 mt-4 grid flex-1 gap-2 text-sm leading-6 ${plan.featured ? "text-[#c9d4e8]" : "text-[#3d4d66]"}`}>
                  {plan.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <Link href="/talk-to-us" className={`${primaryButton} relative z-10 mt-6`}>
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
          <h2 className="mt-3 max-w-xl font-display text-3xl tracking-tight sm:text-4xl md:text-5xl">Change The Menu From Your Phone.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#3d4d66]">
            Your Dinevo account gives you the tools to manage your restaurant menu. You sign in with your username. Categories, dishes, the QR, and the restaurant details are on the same account.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
            <h2 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl">No App. No Cart. Just A Simple Menu.</h2>
            <p className="mt-4 text-sm leading-7 text-[#3d4d66]">
              Guests do not download anything, and they do not place an order on the page. The waiter takes the order.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {reasons.map((text) => (
              <li key={text} className="card-cell flex items-center gap-3 rounded-2xl border border-[#e5e7eb] bg-white p-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#f4f7ff] text-[#2f6bff]">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <p className="text-sm font-semibold leading-6 text-[#0b1f44]">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="questions" className="scroll-mt-24">
        <div className="mx-auto max-w-3xl px-5 py-16 md:py-20">
          <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">FAQ</p>
          <h2 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl">Common Questions</h2>
          <div className="mt-8">
            <FaqList items={questions} />
          </div>
        </div>
      </section>

      <section className="px-5 pb-16">
        <div className="navy-sheen has-soft-dots card-lift mx-auto max-w-6xl rounded-[28px] bg-[#0b1f44] px-6 py-12 text-center text-white md:px-12">
          <SoftDots />
          <p className="relative z-10 text-xs tracking-[0.18em] text-[#9eb6ff] uppercase">For restaurants</p>
          <h2 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl md:text-5xl">Put One QR On Your Tables.</h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#c9d4e8]">
            We&apos;ll open your restaurant account, prepare your menu, and provide your QR code. Guests explore the menu, and your waiter continues taking orders.
          </p>
          <p className="mt-4 text-sm font-semibold text-white">Dinevo, a product of Scanora Digital.</p>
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

      <footer className="border-t border-white/10 bg-[#0b1f44] text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="font-[family-name:var(--font-menu)] text-3xl">Dinevo</p>
            <p className="mt-2 text-sm text-[#c9d4e8]">Smart digital menus. One simple scan.</p>
            <p className="mt-4 text-sm text-[#d5e2f5]">Dinevo is a product of Scanora Digital.</p>
            <Link href="/" className={`${primaryButton} mt-5`}>
              Scanora Digital
            </Link>
          </div>
          <nav aria-label="Quick links">
            <p className="text-xs tracking-[0.16em] text-[#9eb6ff] uppercase">Quick links</p>
            <ul className="mt-4 grid gap-2 text-sm font-medium text-[#d5e2f5]">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white">{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-xs tracking-[0.16em] text-[#9eb6ff] uppercase">Account</p>
            <ul className="mt-4 grid gap-2 text-sm font-medium text-[#d5e2f5]">
              <li><Link href="/login" className="hover:text-white">Log in</Link></li>
              <li><Link href="/talk-to-us" className="hover:text-white">Talk to us</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/15">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-5 text-sm text-[#c9d4e8] sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Dinevo. All rights reserved.</p>
            <p className="flex gap-4">
              <Link href="/privacy" className="hover:text-white">Privacy policy</Link>
              <Link href="/terms" className="hover:text-white">Terms &amp; conditions</Link>
              <Link href="/bg-lab" className="hover:text-white">Background lab</Link>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}


