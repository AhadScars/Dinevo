import Link from "next/link";
import { redirect } from "next/navigation";
import { Wordmark, primaryButton, quietButton } from "@/components/ui";
import { readEnv } from "@/lib/env";
import { getSession } from "@/lib/session";

export const metadata = {
  title: "QR menus for restaurants",
  description:
    "Dinevo gives each restaurant one QR. Guests read the menu and tell the waiter. Owners register, and a super admin sets the plan.",
};

const nav = [
  { href: "#product", label: "Product" },
  { href: "#how", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#owners", label: "Owners" },
  { href: "#questions", label: "Questions" },
];

const facts = [
  ["01", "One code", "Approval creates a single QR. Print that same code for every table."],
  ["02", "The waiter", "Guests read the menu on their phone and say the order out loud."],
  ["03", "A real plan", "The super admin sets the dates. The menu opens only inside that window."],
  ["04", "Rupee prices", "Every dish price is stored in rupees and shown as a clear amount."],
];

const steps = [
  ["Register", "The owner enters the restaurant, a username, and a password. The account stays pending."],
  ["Approve", "A super admin chooses a plan and the start and end dates. That approval creates the menu QR."],
  ["Build the menu", "The owner adds categories and dishes, marks veg or non-veg, and hides anything that is off today."],
  ["Print", "The same QR goes on every table. A later approval keeps that code, so old prints still work."],
  ["At the table", "A guest scans, reads one category at a time, and tells the waiter what to bring."],
];

const ownerTools = [
  ["Categories", "Each category has a name and a photo from the Dinevo library. Guests see one category at a time."],
  ["Dishes", "A dish needs a name and a price. A short note is optional. Veg and non-veg show as a small coloured mark."],
  ["Hide, keep", "Turn a dish off when it is finished for the day. It leaves the guest menu and stays in the editor."],
  ["The printed code", "The owner opens the QR, copies the link, and prints the same card again whenever a table needs one."],
];

const prices = [
  {
    name: "Demo",
    price: "Free",
    unit: "for 3 days",
    detail: "The full menu and one QR, so the restaurant can try Dinevo on a real table.",
    featured: false,
  },
  {
    name: "Monthly",
    price: "₹299",
    unit: "for 30 days",
    detail: "The same menu and the same QR. Renew it when the 30 days end.",
    featured: false,
  },
  {
    name: "Yearly",
    price: "₹999",
    unit: "for 365 days",
    detail: "A full year for a little more than three months at the monthly price.",
    featured: true,
  },
];

const questions = [
  ["Who is Dinevo for?", "Restaurant owners keep the menu. A super admin at DigiHub approves accounts and plans. Guests only read."],
  ["What does it cost?", "The demo is free for 3 days. Monthly is ₹299 for 30 days. Yearly is ₹999 for 365 days. Register first. DigiHub sets the plan when the account is approved."],
  ["What happens after a scan?", "The phone shows the restaurant name, address, phone, GSTIN when it is set, and the dishes. The guest tells the waiter."],
  ["How many QR codes does one restaurant get?", "One. Every table uses that print. Approving the restaurant again does not replace the code."],
  ["When can the owner change dishes?", "While the account is active and today falls inside the plan dates. The public menu closes outside that window."],
  ["Do dishes have photos?", "Categories use a photo. A dish shows its name, price, diet mark, and an optional note of about 240 characters."],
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
  const session = await getSession();
  if (session?.role === "admin") redirect("/admin");
  if (session?.role === "owner") redirect("/owner");

  return (
    <div className="min-h-full bg-[#fff1d2] text-[#2c2118]">
      <header className="sticky top-0 z-20 border-b border-[#f0d7a8] bg-[#fff1d2]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <Wordmark />
          <nav className="hidden items-center gap-6 text-sm font-medium text-[#7a1530] md:flex">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-[#6e1228]">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex gap-2">
            <Link href="/login" className={quietButton}>
              Log in
            </Link>
            <Link href="/register" className={primaryButton}>
              Register
            </Link>
          </div>
        </div>
        <nav className="flex gap-4 overflow-x-auto px-5 py-2 text-sm font-medium text-[#7a1530] md:hidden">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="shrink-0">
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 md:grid-cols-[1.1fr_0.9fr] md:py-20">
        <div>
          <p className="text-xs tracking-[0.18em] text-[#8a6a62] uppercase">DigiHub Solutions</p>
          <h1 className="mt-3 max-w-xl font-display text-5xl leading-[1.05] tracking-tight md:text-6xl">
            The menu for every table, behind one QR.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-[#5c3a32]">
            Dinevo is the QR menu for a restaurant that still takes orders at the table. The owner keeps the dishes current. A super admin approves the account and the plan. Guests scan once, read, and tell the waiter.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/register" className={primaryButton}>
              Register a restaurant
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
          <h2 className="mt-3 max-w-xl font-display text-4xl tracking-tight md:text-5xl">From a new account to a code on the table.</h2>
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

      <section className="bg-[#7a1530] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-20">
          <div>
            <p className="text-xs tracking-[0.18em] text-[#ffd54a] uppercase">On the guest phone</p>
            <h2 className="mt-3 font-display text-4xl tracking-tight md:text-5xl">A menu you can read. An order you still say.</h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-[#f6d7c8]">
              The page opens with the restaurant name, address, phone, and GSTIN in the centre. Category chips sit under a short line, Fresh. Tasty. Served hot. One category shows at a time. Prices stay on yellow pills. The note at the bottom asks the guest to tell the waiter.
            </p>
            <ul className="mt-6 grid gap-3 text-sm leading-6">
              <li>Diet is a small green or red mark, with the words left off the guest list.</li>
              <li>A closed, pending, or expired menu shows one plain notice and hides the restaurant name.</li>
              <li>The page is there to be read. It does not build a cart.</li>
            </ul>
          </div>
          <SampleMenu />
        </div>
      </section>

      <section id="pricing" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-xs tracking-[0.18em] text-[#8a6a62] uppercase">Pricing</p>
          <h2 className="mt-3 max-w-xl font-display text-4xl tracking-tight md:text-5xl">Start with 3 free days.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#5c3a32]">
            Every plan includes the same menu, the same QR, and the same guest page. The demo, the month, and the year only change how long it stays open. Dinevo does not take the payment on this website. DigiHub confirms it when the account is approved.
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
                <p className="mt-4 font-display text-5xl tracking-tight">{plan.price}</p>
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
          <p className="text-xs tracking-[0.18em] text-[#8a6a62] uppercase">Restaurant owner</p>
          <h2 className="mt-3 max-w-xl font-display text-4xl tracking-tight md:text-5xl">The desk where the menu stays current.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#5c3a32]">
            After approval, the owner signs in with the username from registration. Overview, categories, dishes, the QR, and the restaurant details live in one place.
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
            <p className="text-xs tracking-[0.18em] text-[#8a6a62] uppercase">Super admin</p>
            <h2 className="mt-3 font-display text-4xl tracking-tight">Every restaurant, one desk.</h2>
            <p className="mt-4 text-sm leading-7 text-[#5c3a32]">
              DigiHub sees who has registered, who is active, and whose plan is about to end. Plans are defined here. Dinevo records the access. It does not collect the fee.
            </p>
          </div>
          <ul className="grid gap-3">
            {[
              ["Pending to active", "A new restaurant cannot open its menu until you mark it active and set the dates."],
              ["Suspend or reject", "Close an account when it should leave the floor. The guest page stays a short, generic notice."],
              ["The same QR", "Open the restaurant and view the code the owner prints. The approval does not mint a second one."],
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
          <p className="text-xs tracking-[0.18em] text-[#8a6a62] uppercase">Questions</p>
          <h2 className="mt-3 font-display text-4xl tracking-tight">Before you register.</h2>
          <div className="mt-8 divide-y divide-[#f0d7a8] border-y border-[#f0d7a8]">
            {questions.map(([title, text]) => (
              <details key={title} className="group py-4">
                <summary className="cursor-pointer list-none text-base font-semibold text-[#7a1530] [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center justify-between gap-4">
                    {title}
                    <span className="text-[#7a1530] group-open:rotate-45" aria-hidden>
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
          <h2 className="font-display text-4xl tracking-tight md:text-5xl">Put one code on the table.</h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#f6d7c8]">
            Register the restaurant. Wait for approval. Print the QR that Dinevo creates, and keep the menu up to date from the owner desk.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/register" className={primaryButton}>
              Register a restaurant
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
            <p className="mt-1 text-sm text-[#5c3a32]">Dinevo by DigiHub Solutions</p>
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
        <p className="text-[11px] tracking-[0.16em] text-[#ffd54a] uppercase">Sample menu</p>
        <p className="mt-2 font-[family-name:var(--font-menu)] text-4xl leading-none">Your restaurant</p>
        <p className="mt-3 text-sm">Main Road · City</p>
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
