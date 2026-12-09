import Link from "next/link";
import { CompanyFrame, modernLink } from "@/components/company-site";

export const metadata = {
  title: { absolute: "Privacy policy · Scanora Digital" },
  description: "How Scanora Digital handles information on this website and on a signed-in product account.",
};

export default function PrivacyPage() {
  return (
    <CompanyFrame>
      <article className="mx-auto max-w-3xl px-5 py-14 md:py-20">
        <p className="page-kicker text-xs tracking-[0.18em] text-[#5b6b80] uppercase">Privacy policy</p>
        <h1 className="mt-3 font-display text-4xl tracking-tight text-[#0b1f44] sm:text-5xl">Your information</h1>
        <div className="mt-6 grid gap-4 text-base leading-7 text-[#3d4d66]">
          <p>Scanora Digital is based in Kanpur, Uttar Pradesh, India. This page says what this website does with information.</p>
          <p>The company pages explain who we are. You reach us by phone on the <Link href="/contact" className={modernLink}>Contact us</Link> page. There is no form here that stores a message.</p>
          <p>A restaurant account is opened by Scanora Digital. When someone signs in, the browser keeps a sign-in cookie for that session. A guest who opens a menu from a QR code does not create an account on that page, and does not pay from it.</p>
          <p>We do not sell personal information. If you have a question about your information, call us.</p>
        </div>
      </article>
    </CompanyFrame>
  );
}
