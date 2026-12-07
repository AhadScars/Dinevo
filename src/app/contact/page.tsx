import Link from "next/link";
import { CompanyFrame, CompanyIntro } from "@/components/company-site";
import { primaryButton, quietButton } from "@/components/ui";

export const metadata = {
  title: { absolute: "Contact us · Scanora Digital" },
  description: "Contact Scanora Digital about a restaurant account. Guests who scanned a menu should speak to that restaurant.",
};

const ready = ["Restaurant name", "City and full address", "Phone number", "GSTIN, if you have one", "A username for the owner"];

export default function ContactPage() {
  return (
    <CompanyFrame>
      <article className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <CompanyIntro
          kicker="Scanora Digital"
          title="Contact us"
          lede="Scanora opens restaurant accounts for Dinevo. Share the place and a username, and we create the login. A guest who scanned a QR should speak to that restaurant, not to us."
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          <section className="flex flex-col rounded-[28px] bg-[#7a1530] p-6 text-white">
            <p className="text-xs tracking-[0.16em] text-[#ffd54a] uppercase">New restaurant</p>
            <h2 className="mt-3 font-display text-3xl">Open an account</h2>
            <p className="mt-3 flex-1 text-sm leading-7 text-[#f6d7c8]">
              Tell Scanora the restaurant name, address, and phone. We choose the plan, open the account, and give you the username and password. The Dinevo page has the prices and the free menu move.
            </p>
            <Link href="/dinevo" className={`${primaryButton} mt-6 self-start`}>
              See Dinevo
            </Link>
          </section>

          <section className="flex flex-col rounded-[28px] border border-[#f3e0b8] bg-white p-6">
            <p className="text-xs tracking-[0.16em] text-[#8a6a62] uppercase">Already with us</p>
            <h2 className="mt-3 font-display text-3xl text-[#7a1530]">Log in</h2>
            <p className="mt-3 flex-1 text-sm leading-7 text-[#5c3a32]">
              Owners who already have a username sign in and edit the menu from there. Profile details, dishes, and the QR all sit behind that login.
            </p>
            <Link href="/login" className={`${quietButton} mt-6 self-start`}>
              Log in
            </Link>
          </section>

          <section className="flex flex-col rounded-[28px] border border-[#f3e0b8] bg-white p-6">
            <p className="text-xs tracking-[0.16em] text-[#8a6a62] uppercase">Guests</p>
            <h2 className="mt-3 font-display text-3xl text-[#7a1530]">Ask the restaurant</h2>
            <p className="mt-3 flex-1 text-sm leading-7 text-[#5c3a32]">
              You scanned a code on a table. That menu belongs to the restaurant. The phone printed on it is their phone. Ask the waiter about a dish, a price, or your order.
            </p>
            <Link href="/for-guests" className={`${quietButton} mt-6 self-start`}>
              For guests
            </Link>
          </section>
        </div>

        <section className="mt-4 rounded-[28px] border border-[#f3e0b8] bg-[#fff6e8] p-6 md:p-8">
          <h2 className="font-display text-3xl text-[#7a1530]">What to have ready</h2>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {ready.map((item) => (
              <li key={item} className="rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-[#2c2118]">
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-3xl text-sm leading-6 text-[#5c3a32]">
            There is no public sign-up form, public email, or public phone on this site. Scanora opens the account. A note sent from a guest menu does not reach the kitchen.
          </p>
        </section>
      </article>
    </CompanyFrame>
  );
}
