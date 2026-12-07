import { CompanyFrame, CompanyIntro } from "@/components/company-site";

export const metadata = {
  title: { absolute: "Who we are · Scanora Digital" },
  description: "Scanora Digital is the company behind Dinevo, a QR menu for restaurants.",
};

export default function WhoWeArePage() {
  return (
    <CompanyFrame>
      <article className="mx-auto max-w-3xl px-5 py-14 md:py-20">
        <CompanyIntro
          kicker="Who we are"
          title="Scanora Digital"
          lede="Scanora Digital is the company. Dinevo is the QR menu we make for restaurants."
        />
        <div className="mt-10 space-y-6 text-base leading-7 text-[#5c3a32]">
          <p>
            This site is the company home. Dinevo has its own page, with the prices and the setup. If we add another product, it will have its own page too. We will not announce it here before it is ready to use.
          </p>
          <p>
            A restaurant keeps its own menu. Guests open it on their phone, read the dishes, and order with the waiter. We do not take the order, and the page does not take a payment.
          </p>
        </div>
      </article>
    </CompanyFrame>
  );
}
