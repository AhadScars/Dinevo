import Link from "next/link";
import { redirect } from "next/navigation";
import { RegisterForm } from "@/components/register-form";
import { Wordmark } from "@/components/ui";
import { readEnv } from "@/lib/env";
import { getSession } from "@/lib/session";

export const metadata = { title: "Register" };

export default async function RegisterPage() {
  const env = readEnv();
  if (!env.ok) redirect("/setup");
  const session = await getSession();
  if (session?.role === "admin") redirect("/admin");
  if (session?.role === "owner") redirect("/owner");

  return (
    <main className="grid min-h-dvh place-items-center bg-[#fff1d2] px-4 py-6">
      <div className="w-full max-w-2xl">
        <Wordmark plain href="/" />
        <h1 className="mt-4 font-sans text-2xl font-semibold text-[#7a1530]">Create a restaurant</h1>
        <p className="mt-1 text-sm text-[#8a6a62]">The account stays pending until a super admin approves it.</p>
        <div className="mt-4 rounded-[28px] border border-[#f3e0b8] bg-[#fff6e8] p-4 shadow-[0_16px_40px_rgba(122,21,48,0.08)] sm:p-5">
          <RegisterForm />
        </div>
        <p className="mt-4 text-sm text-[#8a6a62]">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-[#7a1530]">
            Log in
          </Link>
        </p>
      </div>
    </main>
  );
}
