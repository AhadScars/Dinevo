import Link from "next/link";
import { CompanyFrame, modernPrimary } from "@/components/company-site";
import { SoftDots } from "@/components/navy-motion";

export const metadata = {
  title: { absolute: "Our products · Scanora Digital" },
  description: "Digital products from Scanora Digital. Dinevo is ₹199 a month without NFC, and ₹249 a month with NFC.",
};

const traits = [
  ["Simple", "Easy to understand and use.", "M12 4v8M8 8h8M6 20h12"],
  ["Fast", "Designed for efficient experiences.", "M13 3L5 14h7l-1 7 8-11h-7l1-7z"],
  ["Secure", "Built with responsible technology practices.", "M12 3l7 3v6c0 4.2-2.8 7.4-7 8.5C7.8 19.4 5 16.2 5 12V6l7-3z"],
  ["Reliable", "Focused on consistent and dependable performance.", "M5 13l4 4L19 7"],
  ["Accessible", "Making digital solutions available to more people and businesses.", "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0"],
];

export default function ProductsPage() {
  return (
    <CompanyFrame>
      <article>
        <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-14 md:grid-cols-[1.15fr_0.85fr] md:py-20">
          <div>
            <p className="page-kicker text-xs tracking-[0.18em] text-[#5b6b80] uppercase">Our products</p>
            <h1 className="mt-3 font-display text-4xl leading-[1.05] tracking-tight text-[#0b1f44] sm:text-6xl">Discover Our <span className="end-gradient">Digital Products.</span></h1>
            <div className="mt-6 grid gap-4 text-base leading-7 text-[#3d4d66]">
              <p>At Scanora Digital, we believe technology should solve real problems and make everyday experiences simpler.</p>
              <p>We develop innovative digital products designed to help businesses improve their operations, enhance customer experiences, and embrace the digital world.</p>
              <p>Every product we create is built with a focus on simplicity, accessibility, security, and reliability.</p>
              <p>Explore our growing collection of digital solutions and discover how technology can make a difference.</p>
            </div>
          </div>
          <aside className="overflow-hidden rounded-[28px] border border-[#e5e7eb] bg-[#f4f7ff] shadow-[0_12px_32px_rgba(11,31,68,0.08)]">
            <div className="px-6 pt-5">
              <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">The company</p>
              <p className="mt-2 font-display text-2xl leading-tight text-[#0b1f44]">Scan. Connect. Experience.</p>
            </div>
            <img src="/featured/scan-connect.jpg" alt="A phone with a QR code on the screen" className="mt-3 h-auto w-full" />
            <ul className="grid gap-3 px-6 pt-4 pb-5 text-[13px] leading-5 text-[#3d4d66]">
              <li><span className="font-semibold text-[#0b1f44]">Smart Digital Products: </span>We build innovative, scan-powered products that make everyday experiences easier.</li>
              <li><span className="font-semibold text-[#0b1f44]">Quick &amp; Easy Access: </span>Users can scan a QR code and access the right information without installing an app or creating an account.</li>
              <li><span className="font-semibold text-[#0b1f44]">Dedicated Product Pages: </span>Every product has its own page with pricing, login, features, and details.</li>
              <li><span className="font-semibold text-[#0b1f44]">Simple Account Setup: </span>We help businesses get started with personalized account creation.</li>
            </ul>
          </aside>
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-14 md:pb-20">
          <h2 className="font-display text-3xl tracking-tight text-[#0b1f44] sm:text-4xl">Explore Our Products</h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-[#3d4d66]">Each product has its own page.</p>
          <div className="mt-8 grid gap-4">
            <article className="card-lift card-zoom overflow-hidden rounded-[28px] border border-[#e5e7eb] bg-white shadow-[0_16px_40px_rgba(11,31,68,0.08)]">
              <div className="grid grid-cols-2 gap-px bg-[#e5e7eb]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/featured/paper-menu.jpg" alt="A paper menu open on a restaurant table" className="aspect-[4/3] w-full object-cover" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/featured/table-qr.jpg" alt="A phone menu beside a QR stand on a restaurant table" className="aspect-[4/3] w-full object-cover" />
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-sm leading-6 text-[#5b6b80]">The printed menu, and the QR guests scan at the table.</p>
                <p className="mt-5 text-xs tracking-[0.16em] text-[#2f6bff] uppercase">Live</p>
                <h3 className="mt-2 font-display text-4xl text-[#0b1f44]">Dinevo</h3>
                <p className="mt-2 font-display text-2xl text-[#0b1f44]">Smart digital menus. One simple scan.</p>
                <p className="mt-4 text-sm leading-6 text-[#3d4d66]">A QR-powered digital menu solution that helps restaurants make their menus accessible through a simple scan.</p>
                <p className="mt-4 text-sm text-[#5b6b80]">Category: Restaurant technology</p>
                <p className="mt-4 font-display text-3xl text-[#0b1f44]">₹199 a month</p>
                <p className="mt-1 text-base text-[#5b6b80]">Without NFC. With NFC: ₹249 a month.</p>
                <Link href="/dinevo" className={`${modernPrimary} mt-6`}>
                  Explore Dinevo
                </Link>
              </div>
            </article>

            <article className="card-lift flex flex-col rounded-[28px] border border-[#e5e7eb] bg-[#f4f7ff] p-6 sm:p-8">
              <p className="text-xs tracking-[0.16em] text-[#5b6b80] uppercase">Coming soon</p>
              <h3 className="mt-3 font-display text-3xl text-[#0b1f44]">Something new is coming.</h3>
              <div className="mt-4 grid gap-3 text-sm leading-6 text-[#3d4d66]">
                <p>We are working on more innovative digital solutions to simplify everyday business challenges.</p>
                <p>More details will be announced soon.</p>
              </div>
            </article>
          </div>
        </section>

        <section className="border-y border-[#e5e7eb] bg-[#f4f7ff]">
          <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
            <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">Our approach to innovation</p>
            <h2 className="mt-3 max-w-3xl font-display text-3xl leading-[1.15] tracking-tight text-[#0b1f44] sm:text-5xl">Built With Purpose. <span className="end-gradient">Designed For People.</span></h2>
            <p className="mt-5 max-w-3xl text-base leading-7 text-[#3d4d66]">We don&apos;t build digital products just to follow technology trends. We focus on identifying real-world challenges and developing practical solutions.</p>
            <p className="mt-4 max-w-3xl text-base leading-7 text-[#3d4d66]">Every product under Scanora Digital reflects our commitment to creating technology that is:</p>
            <ul className="mt-8 grid gap-px overflow-hidden rounded-[28px] border border-[#e5e7eb] bg-[#e5e7eb] sm:grid-cols-2 xl:grid-cols-5">
              {traits.map(([title, text, icon]) => (
                <li key={title} className="navy-sheen card-cell navy-card has-soft-dots bg-[#0b1f44] px-6 py-8 text-white">
                  <SoftDots />
                  <span className="relative z-10 grid h-11 w-11 place-items-center rounded-2xl bg-white/10 text-[#9eb6ff]">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d={icon} />
                    </svg>
                  </span>
                  <h3 className="mt-5 font-display text-2xl text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
          <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">More than just products</p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl tracking-tight text-[#0b1f44] sm:text-5xl">Innovation Is An Ongoing Journey.</h2>
          <div className="mt-6 grid max-w-3xl gap-4 text-base leading-7 text-[#3d4d66]">
            <p>Dinevo is the beginning of our journey, not the limit of our possibilities.</p>
            <p>We are continuously exploring new ideas, technologies, and opportunities to develop digital products for different industries and business needs.</p>
            <p>As Scanora Digital grows, our product ecosystem will grow with it.</p>
            <p>Our goal is to create a collection of meaningful digital solutions that make technology more useful in everyday life.</p>
          </div>
        </section>

        <section className="border-y border-[#e5e7eb] bg-[#f4f7ff]">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-14 sm:flex-row sm:items-center sm:justify-between md:py-16">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">Have an idea or business requirement?</p>
              <h2 className="mt-3 font-display text-3xl tracking-tight text-[#0b1f44] sm:text-4xl">Let&apos;s build something together.</h2>
              <p className="mt-3 text-base leading-7 text-[#3d4d66]">Have a business challenge, collaboration idea, or a requirement for a digital solution? We&apos;d love to hear from you.</p>
            </div>
            <Link href="/contact" className={`${modernPrimary} shrink-0`}>
              Contact Scanora Digital
            </Link>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-6xl px-5 py-14 text-center md:py-20">
            <h2 className="font-display text-3xl leading-[1.25] tracking-tight text-[#0b1f44] sm:text-5xl">One Company. Multiple Innovations. Endless <span className="end-gradient">Possibilities.</span></h2>
            <p className="mt-4 text-base text-[#3d4d66]">Scanora Digital. Where Scanner Meets Technology.</p>
          </div>
        </section>
      </article>
    </CompanyFrame>
  );
}


