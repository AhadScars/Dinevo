import Link from "next/link";
import { CompanyFrame, modernPrimary } from "@/components/company-site";
import { CardRings, SoftDots } from "@/components/navy-motion";

export const metadata = {
  title: { absolute: "Who we are · Scanora Digital" },
  description: "Scanora Digital is a Kanpur-based technology company. Abdul Ahad and Arkam Khan build QR-based software for everyday business.",
};

const founders = [
  {
    name: "Abdul Ahad",
    mark: "AA",
    role: "Co-Founder",
    focus: "Technology & Innovation Lead",
    text: "Leading Scanora Digital's tech vision with scalable software solutions and seamless digital experiences.",
    tone: "navy-sheen has-soft-dots bg-[#0b1f44] text-white",
    dots: true,
  },
  {
    name: "Arkam Khan",
    mark: "AK",
    role: "Co-Founder",
    focus: "Marketing & Business Strategy Lead",
    text: "Driving Scanora Digital's growth through strategic marketing, brand positioning, and strong client partnerships.",
    tone: "bg-[#f4f7ff] text-[#0b1f44]",
    dots: false,
  },
];

const reasons = [
  ["Innovative Digital Products", "We build smart, scan-powered solutions that simplify everyday interactions and connect people with the information they need.", "M12 3l9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5"],
  ["No App. No Hassle.", "Access digital experiences instantly with a simple QR scan. No app downloads, no complicated registration.", "M7 3h10a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM10 18h4"],
  ["Solutions for Every Need", "From digital menus to future-ready business solutions, we create products designed to make everyday tasks easier.", "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"],
  ["Dedicated Product Experiences", "Every product gets its own dedicated platform with features, pricing, account access, and everything users need in one place.", "M4 5h16v14H4zM4 9h16"],
  ["Simple & Personalized Onboarding", "Getting started is easy. We help businesses set up their accounts and get their digital journey started smoothly.", "M12 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM5 20a7 7 0 0 1 14 0"],
  ["Built for Simplicity & Growth", "Our focus is on creating accessible, reliable, and scalable digital products that grow with changing business needs.", "M4 16l5-5 3 3 8-8M14 6h6v6"],
];

const approach = [
  ["Simplicity", "Making technology easy to understand and use.", "M12 4v8M8 8h8M6 20h12"],
  ["Speed", "Creating faster and more efficient experiences.", "M13 3L5 14h7l-1 7 8-11h-7l1-7z"],
  ["Security", "Prioritizing secure and responsible technology.", "M12 3l7 3v6c0 4.2-2.8 7.4-7 8.5C7.8 19.4 5 16.2 5 12V6l7-3z"],
  ["Reliability", "Building dependable digital solutions.", "M5 13l4 4L19 7"],
];

export default function WhoWeArePage() {
  return (
    <CompanyFrame>
      <article>
        <section className="mx-auto grid max-w-6xl items-start gap-10 px-5 py-14 md:grid-cols-[0.9fr_1.1fr] md:py-20">
          <div>
            <p className="page-kicker text-xs tracking-[0.18em] text-[#5b6b80] uppercase">Who we are</p>
            <h1 className="mt-3 font-display text-4xl leading-[1.05] tracking-tight text-[#0b1f44] sm:text-6xl">Scanora Digital</h1>
            <p className="mt-4 text-sm font-semibold tracking-wide text-[#2f6bff]">Kanpur · Founded by Abdul Ahad and Arkam Khan</p>
          </div>
          <div className="grid gap-5 text-base leading-7 text-[#3d4d66]">
            <p>
              Scanora Digital is a Kanpur-based technology company founded by Abdul Ahad and Arkam Khan. We specialize in developing QR-based software solutions that help businesses move towards smarter and more efficient digital operations.
            </p>
            <p>
              We believe technology should make everyday tasks simpler, faster, and more accessible. Through innovative software and user-friendly digital solutions, we aim to bridge the gap between traditional processes and modern technology.
            </p>
            <p>
              From simplifying customer interactions to helping businesses embrace digital transformation, we are committed to creating solutions that make a real difference.
            </p>
          </div>
        </section>

        <section className="has-card-rings navy-sheen bg-[#0b1f44] text-white">
          <CardRings />
          <div className="relative z-10 mx-auto max-w-6xl px-5 py-14 md:py-16">
            <p className="text-xs tracking-[0.18em] text-[#9eb6ff] uppercase">Our mission</p>
            <h2 className="mt-3 max-w-3xl font-display text-3xl tracking-tight sm:text-4xl">Make Everyday Processes Digital, <span className="end-gradient">Faster, More Secure, And Reliable.</span></h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[#c9d4e8]">
              We strive to simplify traditional business operations, improve accessibility, and empower businesses with smart digital solutions that save time and create better experiences.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
          <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">The people</p>
          <h2 className="mt-3 font-display text-3xl tracking-tight text-[#0b1f44] sm:text-4xl">Meet The Founders</h2>
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {founders.map((person) => (
              <article key={person.name} className="card-lift overflow-hidden rounded-[28px] border border-[#e5e7eb] bg-white shadow-[0_16px_40px_rgba(11,31,68,0.06)] sm:grid sm:grid-cols-[9.5rem_1fr]">
                <div className={`grid min-h-36 place-items-center font-display text-5xl ${person.tone}`}>
                  {person.dots ? <SoftDots /> : null}
                  <span className="relative z-10">{person.mark}</span>
                </div>
                <div className="p-6 sm:p-8">
                  <p className="text-xs tracking-[0.16em] text-[#5b6b80] uppercase">{person.role}</p>
                  <h3 className="mt-2 font-display text-3xl text-[#0b1f44]">{person.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-[#2f6bff]">{person.focus}</p>
                  <p className="mt-3 text-sm leading-6 text-[#3d4d66]">{person.text}</p>
                </div>
              </article>
            ))}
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
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-[0.8fr_1.2fr] md:py-20">
            <div>
              <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">The work</p>
              <h2 className="mt-3 font-display text-3xl tracking-tight text-[#0b1f44] sm:text-4xl">What We Do</h2>
            </div>
            <div className="grid gap-6 text-base leading-7 text-[#3d4d66]">
              <p>We develop smart QR-based software solutions that help businesses digitize their everyday operations.</p>
              <p>Our focus is on creating simple, practical, and reliable digital tools that improve customer experiences and make business processes more efficient.</p>
              <p className="font-display text-2xl leading-snug text-[#0b1f44]">Our solutions connect the physical world with <span className="text-[#2f6bff]">digital convenience.</span></p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
          <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">How we work</p>
          <h2 className="mt-3 font-display text-3xl tracking-tight text-[#0b1f44] sm:text-4xl">Our Approach</h2>
          <ol className="mt-8 grid gap-px overflow-hidden rounded-[28px] border border-[#e5e7eb] bg-[#e5e7eb] sm:grid-cols-2 xl:grid-cols-4">
            {approach.map(([title, text, icon]) => (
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
          </ol>
          <Link href="/contact" className={`${modernPrimary} mt-8`}>
            Contact us
          </Link>
        </section>
      </article>
    </CompanyFrame>
  );
}
