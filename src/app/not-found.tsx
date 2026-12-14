import Link from "next/link";
import { CompanyFrame, modernPrimary, modernQuiet } from "@/components/company-site";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <CompanyFrame>
      <main className="mx-auto max-w-3xl px-5 py-20 md:py-28">
        <p className="text-xs tracking-[0.18em] text-[#5b6b80] uppercase">404</p>
        <h1 className="mt-3 max-w-xl font-display text-4xl leading-[1.15] tracking-tight text-[#0b1f44] sm:text-6xl">
          This page is <span className="end-gradient">not here.</span>
        </h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-[#3d4d66]">
          The link may be old, or the address may be wrong. Go back to Scanora Digital, or open Dinevo.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className={modernPrimary}>
            Back to home
          </Link>
          <Link href="/dinevo" className={modernQuiet}>
            Dinevo
          </Link>
          <Link href="/contact" className={modernQuiet}>
            Contact us
          </Link>
        </div>
      </main>
    </CompanyFrame>
  );
}
