import Link from "next/link";
import { CompanyFrame, CompanyIntro, CompanyMore } from "@/components/company-site";
import { primaryButton, quietButton } from "@/components/ui";

export const metadata = {
  title: { absolute: "Talk to us · Scanora Digital" },
  description: "Restaurants register or log in. A guest who scanned a QR talks to that restaurant. This page has no message form.",
};

export default function TalkToUsPage() {
  return (
    <CompanyFrame>
      <article className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <CompanyIntro
          kicker="Talk to us"
          title="Two different conversations"
          lede="A restaurant reaches Scanora by registering or logging in. A guest who scanned a QR talks to that restaurant. This page has no message box, no public email, and no public phone."
        />
        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <section className="flex flex-col rounded-[28px] bg-[#7a1530] p-6 text-white">
            <p className="text-xs tracking-[0.16em] text-[#ffd54a] uppercase">Restaurants</p>
            <h2 className="mt-3 font-display text-4xl">Open an account</h2>
            <p className="mt-3 flex-1 text-sm leading-7 text-[#f6d7c8]">
              New here? Register and tell us the restaurant name, address, and phone, then choose a plan. We open the account. Already registered? Log in. The product page has the prices and the free menu move.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/register" className={primaryButton}>
                Register
              </Link>
              <Link href="/login" className="inline-flex items-center justify-center rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white">
                Log in
              </Link>
              <Link href="/dinevo" className="inline-flex items-center justify-center rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white">
                Dinevo
              </Link>
            </div>
          </section>
          <section className="flex flex-col rounded-[28px] border border-[#f3e0b8] bg-white p-6">
            <p className="text-xs tracking-[0.16em] text-[#8a6a62] uppercase">Guests</p>
            <h2 className="mt-3 font-display text-4xl text-[#7a1530]">Ask the restaurant</h2>
            <p className="mt-3 flex-1 text-sm leading-7 text-[#5c3a32]">
              You scanned a code on a table. That menu belongs to the restaurant. The phone printed on it is their phone. Ask the waiter about a dish, a price, or your order. Scanora made the page. A note sent here would not reach the kitchen.
            </p>
            <Link href="/for-guests" className={`${quietButton} mt-6 self-start`}>
              For guests
            </Link>
          </section>
        </div>
      </article>
      <CompanyMore except="/talk-to-us" />
    </CompanyFrame>
  );
}
