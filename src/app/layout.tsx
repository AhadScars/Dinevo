import type { Metadata } from "next";
import { Libre_Franklin, Lobster, Poppins } from "next/font/google";
import { connection } from "next/server";
import Script from "next/script";
import "./globals.css";

const sans = Libre_Franklin({
  subsets: ["latin"],
  variable: "--font-libre",
});

const display = Poppins({
  subsets: ["latin"],
  weight: "800",
  variable: "--font-poppins",
});

const script = Lobster({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-menu",
});

export const metadata: Metadata = {
  title: {
    default: "Dinevo",
    template: "%s · Dinevo",
  },
  description: "Scanora Digital. Where Scanner Meets Technology.",
  verification: {
    google: "B5szAxHTr32LUgyHk4pFKuRmOm12EtgoEvVQ_3fA2NE",
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  await connection();
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${script.variable} h-full antialiased`}>
      <head>
        <Script id="google-tag-init" strategy="beforeInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'GTM-MZWKW52C');`}
        </Script>
        <Script src="https://www.googletagmanager.com/gtm.js?id=GTM-MZWKW52C" strategy="beforeInteractive" />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
