import Link from "next/link";
import { CompanyFrame, CompanyIntro } from "@/components/company-site";
import { FaqList } from "@/components/faq-list";

export const metadata = {
  title: { absolute: "FAQ · Scanora Digital" },
  description: "Answers about Scanora Digital. Product questions belong on that product's own page.",
};

const questions = [
  { question: "What is Scanora Digital?", answer: "Scanora Digital is the parent company. This website is the company. Products are listed separately." },
  { question: "Is a product the same as the company?", answer: "No. A product has its own page, its own price, and its own account. The company pages do not describe it." },
  { question: "Where are the products?", answer: "On Our products. That is the only page on this site that names them. Open a product from there." },
  { question: "Will you add more products?", answer: "Yes, when people can use them. They will be added to Our products, each with its own page." },
  { question: "How do I reach you?", answer: "This site does not list a public phone number or a public email. For a product, start from Our products. Scanora opens the account from there." },
];

export default function FaqPage() {
  return (
    <CompanyFrame>
      <article className="mx-auto max-w-3xl px-5 py-14 md:py-20">
        <CompanyIntro
          kicker="FAQ"
          title="Questions about the company"
          lede="These answers are about Scanora Digital. A question about a product belongs on that product's page."
        />
        <div className="mt-10">
          <FaqList tone="cards" items={questions} />
        </div>
        <p className="mt-8 text-sm leading-6 text-[#5c3a32]">
          The list of products is on <Link href="/products" className="font-semibold text-[#7a1530] underline decoration-[#ffd54a] underline-offset-4">Our products</Link>.
        </p>
      </article>
    </CompanyFrame>
  );
}
