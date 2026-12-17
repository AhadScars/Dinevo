import Link from "next/link";
import type { ReactNode } from "react";
import { CompanyFrame, companyEmail, modernLink } from "@/components/company-site";

export const metadata = {
  title: { absolute: "Privacy policy · Scanora Digital" },
  description: "How the Scanora Digital website collects, uses, and handles information. Effective 9 December 2026.",
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="font-display text-xl text-[#0b1f44]">{title}</h2>
      <div className="mt-3 grid gap-3 text-base leading-7 text-[#3d4d66]">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <CompanyFrame>
      <article className="mx-auto max-w-3xl px-5 py-14 md:py-20">
        <p className="page-kicker text-xs tracking-[0.18em] text-[#5b6b80] uppercase">Privacy policy</p>
        <h1 className="mt-3 font-display text-4xl leading-[1.1] tracking-tight text-[#0b1f44] sm:text-5xl">Your privacy matters to us.</h1>
        <p className="mt-4 text-lg leading-8 text-[#3d4d66]">We believe in transparency, responsible technology, and protecting your information.</p>
        <p className="mt-3 text-sm text-[#5b6b80]">Last updated: 9 December 2026</p>

        <h2 className="mt-10 font-display text-3xl tracking-tight text-[#0b1f44]">Privacy policy</h2>
        <p className="mt-2 text-sm text-[#5b6b80]">Effective date: 9 December 2026</p>

        <Section title="1. Introduction">
          <p>Welcome to Scanora Digital.</p>
          <p>Scanora Digital is a technology company based in Kanpur, Uttar Pradesh, India. We are committed to respecting your privacy and handling personal information responsibly.</p>
          <p>This Privacy Policy explains how our company website collects, uses, and handles information when you visit or interact with it.</p>
          <p>By using our website, you acknowledge this Privacy Policy.</p>
        </Section>

        <Section title="2. Information we collect">
          <p>Our company website is designed primarily to provide information about Scanora Digital, our products, and our services.</p>
          <p>If you use the contact form, we collect your name, phone number, and message so our team can reply. We store that message.</p>
          <p>If you contact us directly by phone, you voluntarily share information necessary for communication.</p>
          <p>Our website hosting or technical infrastructure may also process limited technical information, such as browser details, IP addresses, and server logs, where applicable.</p>
        </Section>

        <Section title="3. How we use your information">
          <p>Information shared with us may be used to:</p>
          <ul className="grid list-disc gap-1.5 pl-5">
            <li>Respond to your inquiries.</li>
            <li>Communicate about our company and services.</li>
            <li>Address business-related questions.</li>
            <li>Maintain website functionality and security.</li>
            <li>Improve our website and user experience.</li>
          </ul>
          <p>We do not use personal information for purposes unrelated to the services or communication described in this policy without an appropriate basis.</p>
        </Section>

        <Section title="4. Cookies and session information">
          <p>Our website or associated product services may use cookies and similar technologies to support essential functionality.</p>
          <p>For example, when a restaurant account is opened through Scanora Digital, the browser may store a sign-in cookie to maintain the user&apos;s authenticated session.</p>
          <p>Guests accessing a restaurant menu through a QR code do not need to create an account simply to view that menu.</p>
          <p>Viewing a QR menu does not itself require guests to make a payment.</p>
        </Section>

        <Section title="5. Product-specific privacy">
          <p>Scanora Digital develops and operates digital products, including Dinevo.</p>
          <p>Some products may have their own accounts, features, and data-processing requirements.</p>
          <p>Information collected through an individual product may be handled under that product&apos;s separate privacy policy.</p>
          <p>For product-specific privacy questions, please refer to the privacy information provided on the respective product website.</p>
        </Section>

        <Section title="6. Information sharing">
          <p>We respect your privacy.</p>
          <p>We do not sell personal information to third parties.</p>
          <p>Information may be shared with relevant technical service providers where necessary to operate, maintain, protect, or improve our website and services, subject to applicable requirements.</p>
          <p>We may also disclose information when required by applicable law or lawful government requests.</p>
        </Section>

        <Section title="7. Data security">
          <p>We take reasonable measures to protect information against unauthorized access, misuse, alteration, or disclosure.</p>
          <p>However, no website or electronic transmission can be guaranteed to be completely secure.</p>
          <p>We continuously aim to maintain responsible security practices across our digital services.</p>
        </Section>

        <Section title="8. Data retention">
          <p>We retain information only for as long as reasonably necessary for the purposes described in this policy, subject to applicable legal and operational requirements.</p>
          <p>Technical logs and session information may be retained for limited periods depending on their purpose.</p>
        </Section>

        <Section title="9. Your privacy rights">
          <p>Depending on applicable law, you may have rights regarding your personal information, including:</p>
          <ul className="grid list-disc gap-1.5 pl-5">
            <li>Requesting information about personal data we hold.</li>
            <li>Requesting correction of inaccurate information.</li>
            <li>Requesting deletion where legally applicable.</li>
            <li>Raising concerns about how your information is handled.</li>
          </ul>
          <p>To make a privacy-related inquiry, please contact us using the details below.</p>
        </Section>

        <Section title="10. Third-party websites">
          <p>Our website may contain links to external websites, including our individual products and third-party services.</p>
          <p>We are not responsible for the privacy practices of external websites.</p>
          <p>We recommend reviewing their respective privacy policies before sharing personal information.</p>
        </Section>

        <Section title="11. Children&apos;s privacy">
          <p>Our company website is intended for general business and informational purposes.</p>
          <p>We do not knowingly seek to collect personal information from children through this website.</p>
        </Section>

        <Section title="12. Changes to this privacy policy">
          <p>We may update this Privacy Policy from time to time to reflect changes in our website, services, or applicable legal requirements.</p>
          <p>Any updates will be published on this page along with the revised effective date.</p>
        </Section>

        <Section title="13. Contact us">
          <p>If you have questions, concerns, or requests regarding this Privacy Policy or your personal information, please contact Scanora Digital.</p>
          <p>
            Scanora Digital
            <br />
            Kanpur, Uttar Pradesh, India
          </p>
          <p>
            Phone: <a href="tel:+919140980834" className={modernLink}>+91 91409 80834</a>
            <br />
            Phone: <a href="tel:+919335536438" className={modernLink}>+91 93355 36438</a>
            <br />
            Email: <a href={`mailto:${companyEmail}`} className={modernLink}>{companyEmail}</a>
          </p>
          <p>
            Website: <Link href="/" className={modernLink}>Scanora Digital</Link>
          </p>
        </Section>

        <p className="mt-12 font-display text-2xl tracking-tight text-[#0b1f44]">Your Privacy. Our Responsibility.</p>
      </article>
    </CompanyFrame>
  );
}
