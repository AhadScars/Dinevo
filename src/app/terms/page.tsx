import type { ReactNode } from "react";
import { CompanyFrame, companyEmail, modernLink } from "@/components/company-site";

export const metadata = {
  title: { absolute: "Terms · Scanora Digital" },
  description: "Terms for using the Scanora Digital company website. Effective 9 December 2026.",
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="font-display text-xl text-[#0b1f44]">{title}</h2>
      <div className="mt-3 grid gap-3 text-base leading-7 text-[#3d4d66]">{children}</div>
    </section>
  );
}

export default function TermsPage() {
  return (
    <CompanyFrame>
      <article className="mx-auto max-w-3xl px-5 py-14 md:py-20">
        <p className="page-kicker text-xs tracking-[0.18em] text-[#5b6b80] uppercase">Terms of use</p>
        <p className="mt-3 text-xs tracking-[0.16em] text-[#5b6b80] uppercase">Legal information</p>
        <h1 className="mt-3 font-display text-4xl leading-[1.1] tracking-tight text-[#0b1f44] sm:text-5xl">Clear guidelines. Transparent experiences. Responsible use.</h1>
        <p className="mt-3 text-sm text-[#5b6b80]">Last updated: 9 December 2026</p>

        <h2 className="mt-10 font-display text-3xl tracking-tight text-[#0b1f44]">Terms &amp; conditions</h2>
        <p className="mt-2 text-sm text-[#5b6b80]">Effective date: 9 December 2026</p>

        <Section title="1. Introduction">
          <p>Welcome to Scanora Digital.</p>
          <p>These Terms &amp; Conditions govern your access to and use of the Scanora Digital company website.</p>
          <p>Scanora Digital is a technology company based in Kanpur, Uttar Pradesh, India, focused on developing innovative digital solutions and software products.</p>
          <p>By accessing or using this website, you agree to follow these Terms &amp; Conditions.</p>
          <p>If you do not agree with these terms, please discontinue using the website.</p>
        </Section>

        <Section title="2. About this website">
          <p>This website provides general information about Scanora Digital, our company, our vision, and our digital products.</p>
          <p>The company website is intended for informational and communication purposes.</p>
          <p>Product-specific information, including pricing, account access, features, instructions, and service conditions, is provided on the respective product pages.</p>
        </Section>

        <Section title="3. Use of the website">
          <p>You agree to use this website responsibly and for lawful purposes.</p>
          <p>You must not:</p>
          <ul className="grid list-disc gap-1.5 pl-5">
            <li>Use this website for unlawful or fraudulent activities.</li>
            <li>Attempt to damage, disrupt, or interfere with website functionality.</li>
            <li>Attempt unauthorized access to restricted areas or systems.</li>
            <li>Copy or misuse website content without permission.</li>
            <li>Use this website in a way that may harm Scanora Digital or other visitors.</li>
          </ul>
          <p>We reserve the right to restrict access where necessary to protect our website and services.</p>
        </Section>

        <Section title="4. Intellectual property">
          <p>All original content published on this website, including text, graphics, logos, branding, visual designs, and other materials, belongs to Scanora Digital or its respective rights holders, unless otherwise stated.</p>
          <p>You may not reproduce, distribute, modify, or commercially use our website content without prior written permission.</p>
          <p>Product names, logos, and associated branding may have their own applicable intellectual property rights.</p>
        </Section>

        <Section title="5. Products and services">
          <p>Scanora Digital develops and offers digital products designed to address different business needs.</p>
          <p>Each product may have its own dedicated website, pricing structure, account system, features, and usage conditions.</p>
          <p>The terms applicable to an individual product will be provided separately on that product&apos;s website or platform.</p>
          <p>Using a product means agreeing to its applicable terms and policies.</p>
        </Section>

        <Section title="6. Pricing and payments">
          <p>This company website may display general product information and indicative pricing.</p>
          <p>Actual product pricing, subscription plans, payment methods, renewal conditions, and refund policies are governed by the respective product&apos;s pricing and terms pages.</p>
          <p>Please review the relevant product information before purchasing or subscribing to any service.</p>
        </Section>

        <Section title="7. Third-party links">
          <p>Our website may contain links to external websites, platforms, or services.</p>
          <p>These links are provided for convenience and informational purposes.</p>
          <p>Scanora Digital does not control or take responsibility for the content, availability, or policies of external websites.</p>
          <p>Visitors should review the applicable terms and privacy policies of those services.</p>
        </Section>

        <Section title="8. Website availability">
          <p>We aim to keep our website accessible and functioning properly.</p>
          <p>However, we do not guarantee uninterrupted availability or error-free operation at all times.</p>
          <p>We may update, modify, suspend, or discontinue parts of this website when necessary.</p>
        </Section>

        <Section title="9. Limitation of liability">
          <p>To the extent permitted by applicable law, Scanora Digital shall not be responsible for losses arising from temporary website interruptions, third-party websites, unauthorized use of the website, or reliance on general informational content.</p>
          <p>Nothing in these Terms excludes liability that cannot legally be excluded under applicable law.</p>
        </Section>

        <Section title="10. Changes to these terms">
          <p>We may update these Terms &amp; Conditions from time to time to reflect changes in our website, business operations, or applicable legal requirements.</p>
          <p>Updated terms will be published on this page with a revised effective date.</p>
          <p>Continued use of the website after changes are published constitutes acceptance of the updated terms, to the extent permitted by applicable law.</p>
        </Section>

        <Section title="11. Governing law">
          <p>These Terms &amp; Conditions shall be governed by the applicable laws of India.</p>
          <p>Any disputes shall be handled by the competent courts having jurisdiction, subject to applicable law.</p>
        </Section>

        <Section title="12. Contact us">
          <p>If you have any questions or concerns regarding these Terms &amp; Conditions, please contact us.</p>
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
        </Section>

        <p className="mt-12 font-display text-2xl tracking-tight text-[#0b1f44]">Scanora Digital. Where Scanner Meets Technology.</p>
      </article>
    </CompanyFrame>
  );
}
