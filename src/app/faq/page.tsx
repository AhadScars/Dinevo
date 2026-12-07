import Link from "next/link";
import { CompanyFrame, CompanyIntro, CompanyMore } from "@/components/company-site";

export const metadata = {
  title: { absolute: "FAQ · Scanora Digital" },
  description: "Answers about Scanora Digital. Questions about the Dinevo menu, prices, and QR sit on the Dinevo page.",
};

const questions = [
  ["What is Scanora Digital?", "Scanora Digital builds products that start with a scan. The line we use is Where Scanner Meets Technology. Dinevo is the first product on this site."],
  ["Is Dinevo the company?", "No. Dinevo is a product. Scanora Digital is the company. Dinevo has its own page, with the menu, the prices, and the free setup."],
  ["What can I use today?", "Dinevo, a QR menu for restaurants. One code for every table. The owner updates the dishes. Guests read the menu and order with the waiter."],
  ["What does it cost?", "Three days are free. Then it is ₹299 for 30 days, or ₹999 for a year. The full pricing sits on the Dinevo page."],
  ["I scanned a QR at a table. Who do I talk to?", "The restaurant. The name and phone on that menu belong to them. Ask the waiter about a dish, a price, or an order. Scanora made the page. We do not take the order."],
  ["I run a restaurant. How do I start?", "Talk to Scanora about the place and the plan. We open the account, and you get one QR to print. The free move of a menu you already have is explained on the Dinevo page."],
  ["Do you take payments on the menu?", "No. Guests do not pay on the page, and they do not place the order there. They tell the waiter."],
  ["Will you add more products?", "Yes. They will appear on the products page when they are ready, each with its own page."],
  ["How do I reach you?", "Log in if you already have an account. New accounts are opened by Scanora. This site does not list a public phone number or a public email. A guest who scanned a menu should speak to that restaurant."],
  ["Where is the Dinevo FAQ?", "On the Dinevo page, under FAQ. That list is about the menu product. This page is about the company."],
];

export default function FaqPage() {
  return (
    <CompanyFrame>
      <article className="mx-auto max-w-3xl px-5 py-14 md:py-20">
        <CompanyIntro
          kicker="FAQ"
          title="Questions about the company"
          lede="These answers are about Scanora Digital. Prices, the QR, and how a guest uses the menu are on the Dinevo page."
        />
        <div className="mt-10 space-y-3">
          {questions.map(([question, answer]) => (
            <details key={question} className="rounded-2xl border border-[#f3e0b8] bg-white px-5 py-4 open:border-[#7a1530]">
              <summary className="cursor-pointer font-semibold text-[#7a1530]">{question}</summary>
              <p className="mt-3 text-sm leading-6 text-[#5c3a32]">{answer}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-sm leading-6 text-[#5c3a32]">
          Product questions: <Link href="/dinevo#questions" className="font-semibold text-[#7a1530] underline decoration-[#ffd54a] underline-offset-4">Dinevo FAQ</Link>.
        </p>
      </article>
      <CompanyMore except="/faq" />
    </CompanyFrame>
  );
}
