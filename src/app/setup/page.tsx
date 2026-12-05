import { redirect } from "next/navigation";
import { Wordmark } from "@/components/ui";
import { readEnv } from "@/lib/env";

export default function SetupPage() {
  const env = readEnv();
  if (env.ok) redirect("/");

  return (
    <main className="mx-auto flex min-h-full max-w-lg flex-col justify-center px-6 py-16">
      <Wordmark />
      <h1 className="mt-8 font-display text-4xl">Setup is incomplete</h1>
      <p className="mt-3 text-sm text-muted">Copy `.env.example` to `.env` and fill in these values. Dinevo does not ship a default password.</p>
      <ul className="mt-6 space-y-2 text-sm">
        {env.problems.map((problem) => (
          <li key={problem} className="rounded-lg bg-[#f3e4e1] px-3 py-2 text-[#7a3b36]">
            {problem}
          </li>
        ))}
      </ul>
    </main>
  );
}
