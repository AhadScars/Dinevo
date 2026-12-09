import Link from "next/link";
import { redirect } from "next/navigation";
import { ActionForm, SubmitButton } from "@/components/forms";
import { Field, Wordmark } from "@/components/ui";
import { loginAction } from "@/lib/actions/auth";
import { readEnv } from "@/lib/env";
import { getSession } from "@/lib/session";

export const metadata = { title: "Login" };

const steps = [
  ["01", "Account", "We open the restaurant and give you a username."],
  ["02", "Plan", "We set the dates. One QR is created for the restaurant."],
  ["03", "Print", "Put that same code on every table. Guests tell the waiter."],
];

export default async function LoginPage() {
  const env = readEnv();
  if (!env.ok) redirect("/setup");
  const session = await getSession();
  if (session?.role === "admin") redirect("/admin");
  if (session?.role === "owner") redirect("/owner");

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(420px,0.95fr)]">
      <aside className="flex flex-col bg-[#0b1f44] text-white">
        <div className="mx-auto flex w-full max-w-xl flex-1 flex-col px-6 py-8 lg:px-14 lg:py-12">
          <Wordmark href="/" light mark="" />
          <div className="mt-14 hidden lg:block">
            <h2 className="max-w-md font-display text-5xl leading-[1.05] tracking-tight">
              Your menu, on one QR.
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-6 text-[#c9d4e8]">
              You keep the dishes up to date. Guests scan and tell the waiter. They do not order on this page.
            </p>
          </div>
          <ol className="mt-auto hidden max-w-sm divide-y divide-white/15 border-t border-white/15 lg:block">
            {steps.map(([number, title, text]) => (
              <li key={number} className="grid grid-cols-[2.5rem_1fr] gap-3 py-4">
                <span className="text-xs tracking-[0.14em] text-[#c9d4e8]">{number}</span>
                <span>
                  <span className="block text-sm font-medium">{title}</span>
                  <span className="mt-1 block text-sm leading-6 text-[#c9d4e8]">{text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </aside>

      <main className="flex items-center justify-center px-5 py-10">
        <div className="w-full max-w-md">
          <p className="text-[11px] tracking-[0.18em] text-muted uppercase">Restaurant login</p>
          <h1 className="mt-3 font-display text-5xl tracking-tight">Log in</h1>
          <p className="mt-3 text-sm leading-6 text-muted">
            Use the username and password Scanora gave you.
          </p>

          <div className="card-lift mt-8 rounded-lg border border-line bg-card p-6 shadow-[0_8px_24px_rgba(11,31,68,0.06)]">
            <ActionForm action={loginAction} className="grid gap-4">
              <Field label="Username" name="username" autoComplete="username" required autoFocus />
              <Field label="Password" name="password" type="password" autoComplete="current-password" required />
              <SubmitButton className="mt-1 w-full">Log in</SubmitButton>
            </ActionForm>
          </div>

          <p className="mt-6 text-sm text-muted">
            New restaurant?{" "}
            <Link href="/talk-to-us" className="font-medium text-ink underline decoration-line underline-offset-4 hover:text-olive">
              Talk to us
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
