import { CompanyFrame, CompanyIntro, CompanyMore } from "@/components/company-site";

export const metadata = {
  title: { absolute: "Who we are · Scanora Digital" },
  description: "Scanora Digital builds products that start with a scan. Dinevo, a QR menu for restaurants, is the first.",
};

export default function WhoWeArePage() {
  return (
    <CompanyFrame>
      <article className="mx-auto max-w-3xl px-5 py-14 md:py-20">
        <CompanyIntro
          kicker="Who we are"
          title="Scanora Digital"
          lede="Scanora Digital builds products that start with a scan. The line we use is Where Scanner Meets Technology."
        />
        <div className="mt-10 space-y-6 text-base leading-7 text-[#5c3a32]">
          <p>
            Dinevo is the first product on this site. It is a QR menu for restaurants. The company page is the home for Scanora. Each product keeps its own page, the way Dinevo does.
          </p>
          <p>
            A restaurant keeps its own menu. Guests open that menu on their phone, read the dishes, and order with the waiter. Scanora does not take the order, and the menu page does not take a payment.
          </p>
        </div>
        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          {[
            ["The company", "Scanora Digital is the name on this site."],
            ["The product", "Dinevo is the QR menu restaurants use today."],
            ["The guest", "A scanned code opens that restaurant's menu."],
          ].map(([title, text]) => (
            <article key={title} className="rounded-2xl border border-[#f3e0b8] bg-white p-5">
              <h2 className="font-display text-2xl text-[#7a1530]">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-[#5c3a32]">{text}</p>
            </article>
          ))}
        </div>
      </article>
      <CompanyMore except="/who-we-are" />
    </CompanyFrame>
  );
}
