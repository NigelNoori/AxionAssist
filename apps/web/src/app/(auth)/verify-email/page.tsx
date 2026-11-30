import type { Metadata } from "next";
import Link from "next/link";
import { MailCheck } from "lucide-react";

export const metadata: Metadata = { title: "Check your email" };

export default async function VerifyEmailPage({ searchParams }: { searchParams: Promise<{ demo?: string }> }) {
  const { demo } = await searchParams;
  return (
    <div className="text-center">
      <div className="mx-auto w-14 h-14 rounded-2xl bg-[#00E5D1]/12 border border-[#00E5D1]/30 flex items-center justify-center">
        <MailCheck className="w-6 h-6 text-[#008A7E] dark:text-[#00E5D1]" />
      </div>
      <h1 className="mt-6 font-heading text-3xl font-semibold">Check your inbox</h1>
      <p className="mt-3 text-sm text-slate-600 dark:text-zinc-400">
        We sent a sign-in link to your email. It expires in 24 hours. Didn’t get it? Check spam, or try again.
      </p>
      {demo && (
        <p className="mt-6 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm text-amber-800 dark:text-amber-200">
          Demo mode: email sign-in isn’t configured yet. <Link href="/dashboard" className="underline">Open the demo dashboard</Link>.
        </p>
      )}
      <Link href="/login" className="mt-8 inline-block text-sm text-[#008A7E] dark:text-[#00E5D1]">← Back to log in</Link>
    </div>
  );
}
