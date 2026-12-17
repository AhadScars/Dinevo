import type { ReactNode } from "react";
import Link from "next/link";
import { CompanyFrame, companyEmail, modernLink } from "@/components/company-site";
import { FaqList } from "@/components/faq-list";

export const metadata = {
  title: { absolute: "FAQ · Scanora Digital" },
  description: "Answers about Scanora Digital, the company, its founders, and where to find each product.",
};

const groups: { title: string; text: string; items: { question: string; answer: ReactNode }[] }[] = [
  {
    title: "About Scanora Digital",
    text: "Company identity, founders, location and mission.",
    items: [
      {
        question: "What is Scanora Digital?",
        answer:
          "Scanora Digital is a technology company focused on developing innovative digital solutions, particularly QR-based software products. We aim to make everyday business processes simpler, faster, more secure, and reliable through technology.",
      },
      {
        question: "Is Scanora Digital a product or a company?",
        answer:
          "Scanora Digital is the parent company behind our digital products. Each product operates under the Scanora Digital brand and may have its own dedicated website, features, pricing, and account system.",
      },
      {
        question: "Where is Scanora Digital based?",
        answer: "Scanora Digital is based in Kanpur, Uttar Pradesh, India. We aim to provide digital solutions to businesses across different locations.",
      },
      {
        question: "Who founded Scanora Digital?",
        answer:
          "Scanora Digital was founded by Abdul Ahad and Arkam Khan. Both founders work together to develop the company, with responsibilities across technology, IT management, marketing, and business management.",
      },
      {
        question: "What does Scanora Digital do?",
        answer:
          "We develop QR-based software and digital solutions that help businesses modernize their operations, improve accessibility, and create better customer experiences.",
      },
    ],
  },
  {
    title: "Products And Services",
    text: "Products, software solutions and future launches.",
    items: [
      {
        question: "What products does Scanora Digital offer?",
        answer: (
          <>
            Our products are listed on the <Link href="/products" className={modernLink}>Our products</Link> page. Each product has its own dedicated page where you can explore its features, pricing, and other details.
          </>
        ),
      },
      {
        question: "Will Scanora Digital launch more products?",
        answer: (
          <>
            Yes! We aim to continuously develop new digital solutions. As new products become ready for public use, they will be introduced on our <Link href="/products" className={modernLink}>Our products</Link> page.
          </>
        ),
      },
      {
        question: "Does Scanora Digital provide customized software solutions?",
        answer: (
          <>
            Our primary focus is developing practical digital products for businesses. For specific software requirements or business inquiries, please <Link href="/contact" className={modernLink}>contact our team</Link> to discuss the possibilities.
          </>
        ),
      },
    ],
  },
  {
    title: "Contact And Support",
    text: "Contact details and company updates.",
    items: [
      {
        question: "How can I contact Scanora Digital?",
        answer: (
          <>
            You can call us, or email <a href={`mailto:${companyEmail}`} className={modernLink}>{companyEmail}</a>. The numbers and the form are on our <Link href="/contact" className={modernLink}>Contact us</Link> page. For product-related questions, you can also visit the respective product page from <Link href="/products" className={modernLink}>Our products</Link>.
          </>
        ),
      },
      {
        question: "How can I stay updated about Scanora Digital?",
        answer: "You can follow our official social media channels and visit our website for company announcements, new product launches, and updates.",
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <CompanyFrame>
      <article>
        <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
          <p className="page-kicker text-xs tracking-[0.18em] text-[#5b6b80] uppercase">Frequently asked questions</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[1.05] tracking-tight text-[#0b1f44] sm:text-6xl">Got Questions? We&apos;re Here To Help.</h1>
          <div className="mt-6 grid max-w-3xl gap-4 text-base leading-7 text-[#3d4d66]">
            <p>Find answers to common questions about Scanora Digital, our company, our products, and how we operate.</p>
            <p>
              These FAQs cover Scanora Digital as a company. For product-specific information, features, pricing, and support, please visit the product&apos;s own page from <Link href="/products" className={modernLink}>Our products</Link>.
            </p>
          </div>
        </section>

        {groups.map((group, index) => (
          <section key={group.title} className={index === 1 ? "border-y border-[#e5e7eb] bg-[#f4f7ff]" : "bg-white"}>
            <div className={`mx-auto grid max-w-6xl gap-8 px-5 py-14 md:grid-cols-[0.72fr_1.28fr] md:py-20 ${index < 2 ? "md:items-center" : ""}`}>
              <div>
                <p className="text-xs tracking-[0.16em] text-[#2f6bff]">0{index + 1}</p>
                <h2 className="mt-3 font-display text-3xl tracking-tight text-[#0b1f44] sm:text-4xl">{group.title}</h2>
                <p className="mt-3 max-w-sm text-sm leading-6 text-[#5b6b80]">{group.text}</p>
              </div>
              <FaqList tone="cards" items={group.items} />
            </div>
          </section>
        ))}
      </article>
    </CompanyFrame>
  );
}
