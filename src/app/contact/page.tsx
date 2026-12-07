import Link from "next/link";
import { CompanyFrame } from "@/components/company-site";
import { primaryButton } from "@/components/ui";

const phones = [
  { display: "+91 91409 80834", href: "tel:+919140980834" },
  { display: "+91 93355 36438", href: "tel:+919335536438" },
];

export const metadata = {
  title: { absolute: "Contact us · Scanora Digital" },
  description: "Call Scanora Digital on +91 91409 80834 or +91 93355 36438.",
};

export default function ContactPage() {
  return (
    <CompanyFrame>
      <article className="mx-auto grid max-w-6xl items-start gap-10 px-5 py-14 md:py-20 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-xs tracking-[0.18em] text-[#8a6a62] uppercase">Contact us</p>
          <h1 className="mt-3 font-display text-4xl leading-tight tracking-tight sm:text-5xl">Get in touch</h1>
          <p className="mt-5 max-w-md text-base leading-7 text-[#5c3a32]">
            Call either number. If you want a product, open Our products. The price and the way to start are on that product&apos;s page.
          </p>

          <div className="mt-10 grid gap-6">
            <section className="flex gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#7a1530] text-[#ffd54a]">
                <PhoneMark />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-[#2c2118]">Phone</h2>
                <div className="mt-1 grid gap-1">
                  {phones.map((phone) => (
                    <a key={phone.href} href={phone.href} className="text-lg font-semibold text-[#7a1530] underline decoration-[#ffd54a] underline-offset-4">
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>
            </section>

            <section className="flex gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#7a1530] text-[#ffd54a]">
                <ListMark />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-[#2c2118]">Products</h2>
                <Link href="/products" className="mt-1 inline-block text-lg font-semibold text-[#7a1530] underline decoration-[#ffd54a] underline-offset-4">
                  Our products
                </Link>
                <p className="mt-1 text-sm leading-6 text-[#5c3a32]">Each product has its own page.</p>
              </div>
            </section>
          </div>
        </div>

        <section className="rounded-[28px] border border-[#f3e0b8] bg-white p-6 shadow-[0_16px_40px_rgba(122,21,48,0.08)] sm:p-8">
          <h2 className="font-display text-3xl text-[#7a1530]">Call us</h2>
          <p className="mt-2 text-sm leading-6 text-[#5c3a32]">Tap a number. It opens the dialer on your phone.</p>
          <div className="mt-6 grid gap-3">
            {phones.map((phone) => (
              <a key={phone.href} href={phone.href} className="block rounded-2xl border border-[#f3e0b8] bg-[#fff6e8] px-4 py-4">
                <span className="block text-xs tracking-[0.14em] text-[#8a6a62] uppercase">Phone</span>
                <span className="mt-1 block font-display text-2xl whitespace-nowrap text-[#7a1530] sm:text-3xl">{phone.display}</span>
                <span className={`${primaryButton} mt-3`}>Call</span>
              </a>
            ))}
          </div>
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

function ListMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="h-6 w-6">
      <path d="M8 7h11M8 12h11M8 17h11" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M4.5 7h.01M4.5 12h.01M4.5 17h.01" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}
