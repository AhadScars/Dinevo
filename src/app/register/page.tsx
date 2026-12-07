import Link from "next/link";
import { redirect } from "next/navigation";
import { Wordmark, primaryButton, quietButton } from "@/components/ui";
import { readEnv } from "@/lib/env";
import { getSession } from "@/lib/session";

export const metadata = {
  title: "Accounts",
  robots: { index: false, follow: false },
};

export default async function RegisterPage() {
  const env = readEnv();
  if (!env.ok) redirect("/setup");
  const session = await getSession();
  if (session?.role === "admin") redirect("/admin/restaurants/new");
  if (session?.role === "owner") redirect("/owner");

  return (
    <main className="grid min-h-dvh place-items-center bg-[#ffffff] px-4 py-6">
      <div className="w-full max-w-xl">
        <Wordmark plain href="/" />
        <h1 className="mt-4 font-sans text-2xl font-semibold text-[#0b1f44]">Scanora opens restaurant accounts</h1>
        <p className="mt-3 text-sm leading-6 text-[#3d4d66]">
          Restaurants do not sign up on this page. If you already have a username, log in. If you want Dinevo for your tables, contact Scanora and we will open the account.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/login" className={primaryButton}>
            Log in
          </Link>
          <Link href="/talk-to-us" className={quietButton}>
            Talk to us
          </Link>
        </div>
      </div>
    </main>
  );
}
