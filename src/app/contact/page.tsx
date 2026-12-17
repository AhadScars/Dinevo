import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { CompanyFrame, companyEmail, modernLink } from "@/components/company-site";

const phones = [
  { display: "+91 91409 80834", href: "tel:+919140980834" },
  { display: "+91 93355 36438", href: "tel:+919335536438" },
];

export const metadata = {
  title: { absolute: "Contact us · Scanora Digital" },
  description: "Call or email Scanora Digital, or send your name, phone, and a message.",
};

export default function ContactPage() {
  return (
    <CompanyFrame>
      <article className="mx-auto grid max-w-6xl items-start gap-10 px-5 py-14 md:py-20 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="page-kicker text-xs tracking-[0.18em] text-[#5b6b80] uppercase">Contact us</p>
          <h1 className="mt-3 font-display text-4xl leading-tight tracking-tight text-[#0b1f44] sm:text-5xl">Get In Touch</h1>
          <p className="mt-5 max-w-md text-base leading-7 text-[#3d4d66]">
            Call either number, email us, or send a message. If you want a product, open Our products. The price and the way to start are on that product&apos;s page.
          </p>

          <div className="mt-10 grid gap-6">
            <section className="flex gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#0b1f44] text-white">
                <PhoneMark />
              </span>
              <div>
                <h2 className="font-display text-sm text-[#0b1f44]">Phone</h2>
                <div className="mt-1 grid gap-1">
                  {phones.map((phone) => (
                    <a key={phone.href} href={phone.href} className={`text-lg ${modernLink}`}>
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>
            </section>

            <section className="flex gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#0b1f44] text-white">
                <MailMark />
              </span>
              <div>
                <h2 className="font-display text-sm text-[#0b1f44]">Email</h2>
                <a href={`mailto:${companyEmail}`} className={`mt-1 inline-block text-lg break-all ${modernLink}`}>
                  {companyEmail}
                </a>
              </div>
            </section>

            <section className="flex gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#0b1f44] text-white">
                <ListMark />
              </span>
              <div>
                <h2 className="font-display text-sm text-[#0b1f44]">Products</h2>
                <Link href="/products" className={`mt-1 inline-block text-lg ${modernLink}`}>
                  Our products
                </Link>
                <p className="mt-1 text-sm leading-6 text-[#3d4d66]">Each product has its own page.</p>
              </div>
            </section>
          </div>
        </div>

        <section className="rounded-[28px] border border-[#e5e7eb] bg-white p-6 shadow-[0_12px_32px_rgba(11,31,68,0.08)] sm:p-8">
          <h2 className="font-display text-3xl text-[#0b1f44]">Send A Message</h2>
          <p className="mt-2 text-sm leading-6 text-[#3d4d66]">Leave your name, phone, and what you need. We will call you back.</p>
          <ContactForm />
        </section>
      </article>
    </CompanyFrame>
  );
}

function PhoneMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="h-6 w-6">
      <path
        d="M8 3.5h2.2l1.2 3.2-1.7 1a12 12 0 0 0 5.6 5.6l1-1.7 3.2 1.2V15a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 6 6.7 2 2 0 0 1 8 3.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MailMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="h-6 w-6">
      <path d="M4 7.5h16v10H4z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="m4.5 8 7.5 6 7.5-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ListMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="h-6 w-6">
      <path d="M8 7h11M8 12h11M8 17h11" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M4.5 7h.01M4.5 12h.01M4.5 17h.01" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}
