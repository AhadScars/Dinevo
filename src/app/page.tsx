import Link from "next/link";
import { redirect } from "next/navigation";
import { CompanyFrame, modernPrimary, modernQuiet } from "@/components/company-site";
import { CardRings, SoftDots } from "@/components/navy-motion";
import { QrMark } from "@/components/ui";
import { readEnv } from "@/lib/env";

export const metadata = {
  title: { absolute: "Scanora Digital" },
  description: "Scanora Digital. Where Scanner Meets Technology. Dinevo, our QR menu, is the product you can use today.",
};

const services = [
  ["Smart Scan-to-Access Solutions", "Turn a simple QR code scan into a seamless digital experience. Customers can instantly access the right information or service using their smartphone, with no app installation required."],
  ["Dedicated Product Experiences", "Every product comes with its own dedicated page, pricing, login, and instructions. We keep everything organized so users can easily understand and access the service they need."],
  ["Personalized Account Setup", "Getting started is simple. Contact our team, share your business requirements, and we'll help you choose the right plan and set up your account. No public signup required."],
];

const dinevoSteps = [
  ["Tell us about your restaurant", "Share the name, address, phone, and a username. We open the account for you.", "M4 20V9l8-5 8 5v11M9 20v-6h6v6"],
  ["Your QR is ready", "As soon as the account is active, you get one menu code to print.", "M5 5h6v6H5zM13 5h6v6h-6zM5 13h6v6H5zM14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2z"],
  ["Add today’s menu", "Create categories, set prices, and mark veg or non-veg. Hide a dish when it runs out.", "M5 6h14M5 12h14M5 18h9"],
  ["Put it on the table", "Use the same print everywhere. Renewing your plan keeps that code.", "M4 10h16v8H4zM8 10V7a4 4 0 0 1 8 0v3"],
  ["Guests scan and order", "They browse one category at a time and tell the waiter what they would like.", "M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2"],
];

const reasons = [
  ["Innovative Digital Products", "We build smart, scan-powered solutions that simplify everyday interactions and connect people with the information they need.", "M12 3l9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5"],
  ["No App. No Hassle.", "Access digital experiences instantly with a simple QR scan. No app downloads, no complicated registration.", "M7 3h10a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM10 18h4"],
  ["Solutions for Every Need", "From digital menus to future-ready business solutions, we create products designed to make everyday tasks easier.", "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"],
  ["Dedicated Product Experiences", "Every product gets its own dedicated platform with features, pricing, account access, and everything users need in one place.", "M4 5h16v14H4zM4 9h16"],
  ["Simple & Personalized Onboarding", "Getting started is easy. We help businesses set up their accounts and get their digital journey started smoothly.", "M12 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM5 20a7 7 0 0 1 14 0"],
  ["Built for Simplicity & Growth", "Our focus is on creating accessible, reliable, and scalable digital products that grow with changing business needs.", "M4 16l5-5 3 3 8-8M14 6h6v6"],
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
        <div className="hero-scan hero-scan-corner" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-24">
        <div>
          <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">Scanora Digital</p>
          <h1 className="mt-3 max-w-xl font-display text-4xl leading-[1.05] tracking-tight text-[#0b1f44] sm:text-5xl md:text-6xl">
            Where Scanner <span className="hero-word end-gradient">Meets</span> <span className="hero-word hero-word-late end-gradient">Technology</span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-[#3d4d66]">
            Scanora Digital is the company behind innovative scan-powered digital solutions. We create smart, simple, and accessible products that make everyday experiences seamless. Our first product, Dinevo, brings restaurant menus online through QR codes, making it easy for customers to browse menus with a quick scan.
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
        <aside className="card-lift self-start rounded-[28px] border border-[#e5e7eb] bg-[#f4f7ff] px-6 py-5 shadow-[0_12px_32px_rgba(11,31,68,0.08)]">
          <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">The company</p>
          <p className="mt-2 font-display text-2xl leading-tight text-[#0b1f44]">Scan. Connect. Experience.</p>
          <CompanyBurst />
          <ul className="mt-1 grid gap-2 text-[13px] leading-5 text-[#3d4d66]">
            <li><span className="font-semibold text-[#0b1f44]">Smart Digital Products: </span>We build innovative, scan-powered products that make everyday experiences easier.</li>
            <li><span className="font-semibold text-[#0b1f44]">Quick &amp; Easy Access: </span>Users can scan a QR code and access the right information without installing an app or creating an account.</li>
            <li><span className="font-semibold text-[#0b1f44]">Dedicated Product Pages: </span>Every product has its own page with pricing, login, features, and details.</li>
            <li><span className="font-semibold text-[#0b1f44]">Simple Account Setup: </span>We help businesses get started with personalized account creation.</li>
          </ul>
        </aside>
        </div>
      </section>

      <section className="border-t border-[#e5e7eb] bg-[#f4f7ff]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">Our services</p>
          <h2 className="mt-3 max-w-xl font-display text-3xl tracking-tight text-[#0b1f44] sm:text-4xl">What Scanora Offers</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#3d4d66]">
            At Scanora Digital, we create practical digital products that make everyday tasks simpler. From building the technology to setting up accounts, we make sure everything is ready to use.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {services.map(([title, text], index) => (
              <article key={title} className="navy-sheen card-lift has-soft-dots rounded-2xl border border-[#0b1f44] bg-[#0b1f44] p-5 text-white shadow-[0_8px_18px_rgba(11,31,68,0.06)]">
                <SoftDots />
                <p className="text-xs tracking-[0.16em] text-white">0{index + 1}</p>
                <h3 className="mt-2 font-display text-2xl text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-white">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#e5e7eb]">
        <div className="mx-auto max-w-7xl px-5 py-16 md:py-20">
          <article className="card-lift overflow-hidden rounded-[28px] border border-[#e5e7eb] bg-white shadow-[0_16px_40px_rgba(11,31,68,0.08)]">
            <div className="grid lg:grid-cols-[1.18fr_0.82fr]">
              <div className="bg-[#f4f7ff] px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
                <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#2f6bff] uppercase shadow-[0_6px_16px_rgba(11,31,68,0.06)]">
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.2 13.6 8 19.4 9.6 13.6 11.2 12 17l-1.6-5.8L4.6 9.6 10.4 8 12 2.2z" />
                    <path d="M18.2 14.2 19 16.6 21.4 17.4 19 18.2 18.2 20.6 17.4 18.2 15 17.4 17.4 16.6 18.2 14.2z" />
                  </svg>
                  New product
                </p>
                <h2 className="mt-5 max-w-xl font-display text-4xl leading-[1.05] tracking-tight text-[#0b1f44] sm:text-5xl">
                  Turn Your Paper Menu Into A <span className="end-gradient">Smart QR Menu</span>
                </h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-[#5b6b80]">
                  Place one QR on every table. <span className="end-gradient">Guests browse the latest menu, and you change a price from one place so every table shows it.</span>
                </p>
                <ul className="mt-6 grid gap-3">
                  {dinevoSteps.map(([title, text, icon]) => (
                    <li key={title} className="card-cell flex gap-3 rounded-2xl border border-[#e5e7eb] bg-white px-4 py-3">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#f4f7ff] text-[#2f6bff]">
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d={icon} />
                        </svg>
                      </span>
                      <div>
                        <h3 className="font-semibold text-[#0b1f44]">{title}</h3>
                        <p className="mt-0.5 text-sm leading-6 text-[#5b6b80]">{text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link href="/dinevo" className="inline-flex items-center gap-2 rounded-2xl bg-[#2f6bff] px-5 py-3.5 text-base font-semibold text-white hover:bg-[#1f5bef]">
                    Open Dinevo
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </Link>
                  <p className="inline-flex items-center gap-2 rounded-full border border-[#c9ecd6] bg-[#f3fbf6] px-3 py-2 text-sm font-semibold text-[#1b7a3a]">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-white">
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    Ready under 10 min · Publish
                  </p>
                </div>
              </div>
              <div className="relative min-h-[28rem] lg:min-h-0">
                <div className="absolute inset-0 grid grid-rows-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/featured/paper-menu.jpg" alt="A paper menu open on a restaurant table" className="h-full w-full object-cover" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/featured/table-qr.jpg" alt="A phone menu beside a QR stand on a restaurant table" className="h-full w-full object-cover" />
                </div>
                <p className="navy-sheen has-soft-dots absolute top-1/2 left-1/2 z-10 w-[min(16rem,82%)] -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-[#0b1f44] px-5 py-4 text-center font-display text-xl leading-tight text-white shadow-[0_16px_40px_rgba(11,31,68,0.28)]">
                  <SoftDots />
                  From the paper menu <span className="end-gradient-ice">to one QR</span>
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="has-card-rings navy-sheen bg-[#0b1f44] text-white">
        <CardRings />
        <div className="relative z-10 mx-auto max-w-6xl px-5 py-14 text-center sm:py-16">
          <p className="font-display text-3xl tracking-tight sm:text-4xl">The Company Builds It. The Product Page Is Where You Use It.</p>
          <p className="mt-3 text-base text-[#c9d4e8]">Scanora Digital opens the account. The price, the login, and the instructions stay with the product.</p>
          <Link href="/who-we-are" className="mt-6 inline-flex text-sm font-semibold text-white underline decoration-[#2f6bff] underline-offset-4">
            Who we are
          </Link>
        </div>
      </section>

      <section className="border-t border-[#e5e7eb]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <div className="overflow-hidden rounded-[28px] border border-[#e5e7eb] lg:grid lg:grid-cols-[1.18fr_0.82fr]">
            <div className="has-card-rings navy-sheen flex flex-col justify-center bg-[#0b1f44] px-6 py-10 text-white sm:px-10 sm:py-12 lg:order-2">
              <CardRings />
              <p className="relative z-10 text-xs tracking-[0.18em] text-[#9eb6ff] uppercase">Why Scanora</p>
              <h2 className="mt-3 font-display text-3xl leading-tight tracking-tight sm:text-4xl">Why Choose Scanora Digital?</h2>
              <p className="mt-4 max-w-sm text-base leading-7 text-[#c9d4e8]">We turn simple scans into smarter digital experiences.</p>
            </div>
            <ol className="divide-y divide-[#e5e7eb] bg-white">
              {reasons.map(([title, text, icon]) => (
                <li key={title} className="card-cell flex gap-4 px-6 py-5 sm:px-8">
                  <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#f4f7ff] text-[#2f6bff]">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d={icon} />
                    </svg>
                  </span>
                  <div>
                    <h3 className="font-display text-lg text-[#0b1f44]">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-[#3d4d66]">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-t border-[#e5e7eb] bg-[#f4f7ff]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:py-20 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">Get in touch</p>
            <h2 className="mt-3 max-w-xl font-display text-3xl tracking-tight text-[#0b1f44] sm:text-4xl">Have An Idea? Let&apos;s Make It Digital.</h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#3d4d66]">
              Whether you&apos;re looking for a smarter way to connect customers, exploring our products, or interested in something new, we&apos;d love to hear from you.
            </p>
            <p className="mt-3 max-w-xl text-base leading-7 text-[#3d4d66]">
              Have a restaurant? Ask us about Dinevo. Have a new idea or business requirement? Let&apos;s discuss how Scanora Digital can help.
            </p>
          </div>
          <div className="rounded-[28px] border border-[#e5e7eb] bg-white p-6 shadow-[0_16px_40px_rgba(11,31,68,0.08)] sm:p-8">
            <p className="font-display text-2xl text-[#0b1f44]">Call us directly</p>
            <div className="mt-5 grid gap-3">
              {[
                ["+91 91409 80834", "tel:+919140980834"],
                ["+91 93355 36438", "tel:+919335536438"],
              ].map(([label, href]) => (
                <a key={href} href={href} className="card-lift flex items-center gap-3 rounded-2xl border border-[#e5e7eb] px-4 py-3 text-[#0b1f44] hover:border-[#2f6bff] hover:bg-[#f4f7ff]">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#f4f7ff] text-[#2f6bff]">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2" />
                    </svg>
                  </span>
                  <span className="text-lg font-semibold">{label}</span>
                </a>
              ))}
            </div>
            <Link href="/contact" className={`${modernPrimary} mt-6 w-full`}>
              Contact us
            </Link>
            <p className="mt-4 text-center text-sm leading-6 text-[#5b6b80]">Let&apos;s connect and create something smarter together.</p>
          </div>
        </div>
      </section>
    </CompanyFrame>
  );
}

const burstIcons = [
  { x: "-104px", y: "-24px", d: "0.45s", dPath: "M5 7h14M5 12h14M5 17h9" },
  { x: "-68px", y: "-68px", d: "0.55s", dPath: "M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM11 18h2" },
  { x: "0px", y: "-78px", d: "0.65s", dPath: "M10 14a4 4 0 0 0 6 .4l1.6-1.6a4 4 0 0 0-5.6-5.6L11 8M14 10a4 4 0 0 0-6-.4l-1.6 1.6a4 4 0 0 0 5.6 5.6L13 16" },
  { x: "68px", y: "-68px", d: "0.75s", dPath: "M12 21s6-5.4 6-10a6 6 0 1 0-12 0c0 4.6 6 10 6 10zM12 11.2a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8z" },
  { x: "104px", y: "-24px", d: "0.85s", dPath: "M4 9h16l-1.2 10H5.2L4 9zM8 9l1.4-4h5.2L16 9M9 13v3M15 13v3" },
  { x: "78px", y: "46px", d: "0.95s", dPath: "M5 6h14v8H8l-3 3V6z" },
  { x: "0px", y: "62px", d: "1.05s", dPath: "M4 7h16v11H4zM8 15l2.2-2.4 1.8 1.8L15 11l5 5" },
  { x: "-78px", y: "46px", d: "1.15s", dPath: "M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM8.6 12.2l2.3 2.3 4.5-4.8" },
];

function CompanyBurst() {
  return (
    <div className="company-burst" aria-hidden="true">
      {burstIcons.map((icon) => (
        <span
          key={icon.dPath}
          className="company-icon"
          style={{ ["--x" as string]: icon.x, ["--y" as string]: icon.y, ["--d" as string]: icon.d }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d={icon.dPath} />
          </svg>
        </span>
      ))}
      <span className="company-qr">
        <QrMark className="h-[54px] w-[54px]" />
        <span className="company-qr-line" />
      </span>
    </div>
  );
}


