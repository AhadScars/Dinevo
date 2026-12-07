import Link from "next/link";
import { CompanyFrame, CompanyIntro } from "@/components/company-site";
import { FaqList } from "@/components/faq-list";
import { PaperMenuScenes } from "@/components/paper-menu-scenes";

export const metadata = {
  title: { absolute: "FAQ · Scanora Digital" },
  description: "Answers about Scanora Digital. Questions about the Dinevo menu, prices, and QR sit on the Dinevo page.",
};

const questions = [
  {
    question: "What real problem does a scan solve?",
    answer: (
      <>
        <p>
          A paper menu tears, stains, and has to be rewritten when a price changes. Every guest handles the same card, and the waiter carries it from table to table. A scan opens a clean menu on the phone the guest already has. Change a price once, and every table sees it.
        </p>
        <PaperMenuScenes />
      </>
    ),
  },
  { question: "What is Scanora Digital?", answer: "Scanora Digital builds products that start with a scan. The line we use is Where Scanner Meets Technology. Dinevo is the first product on this site." },
  { question: "Is Dinevo the company?", answer: "No. Dinevo is a product. Scanora Digital is the company. Dinevo has its own page, with the menu, the prices, and the free setup." },
  { question: "What can I use today?", answer: "Dinevo, a QR menu for restaurants. One code for every table. The owner updates the dishes. Guests read the menu and order with the waiter." },
  { question: "What does it cost?", answer: "Three days are free. Then it is ₹299 for 30 days, or ₹999 for a year. The full pricing sits on the Dinevo page." },
  { question: "I scanned a QR at a table. Who do I talk to?", answer: "The restaurant. The name and phone on that menu belong to them. Ask the waiter about a dish, a price, or an order. Scanora made the page. We do not take the order." },
  { question: "I run a restaurant. How do I start?", answer: "Talk to Scanora about the place and the plan. We open the account, and you get one QR to print. The free move of a menu you already have is explained on the Dinevo page." },
  { question: "Do you take payments on the menu?", answer: "No. Guests do not pay on the page, and they do not place the order there. They tell the waiter." },
  { question: "Will you add more products?", answer: "Yes. They will appear on the products page when they are ready, each with its own page." },
  { question: "How do I reach you?", answer: "Log in if you already have an account. New accounts are opened by Scanora. This site does not list a public phone number or a public email. A guest who scanned a menu should speak to that restaurant." },
  { question: "Where is the Dinevo FAQ?", answer: "On the Dinevo page, under FAQ. That list is about the menu product. This page is about the company." },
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
        <div className="mt-10">
          <FaqList tone="cards" items={questions} />
        </div>
        <p className="mt-8 text-sm leading-6 text-[#5c3a32]">
          Product questions: <Link href="/dinevo#questions" className="font-semibold text-[#7a1530] underline decoration-[#ffd54a] underline-offset-4">Dinevo FAQ</Link>.
        </p>
      </article>
    </CompanyFrame>
  );
}
