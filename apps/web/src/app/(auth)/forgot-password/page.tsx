import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = { title: "Trouble signing in" };

export default function ForgotPasswordPage() {
  return (
    <div>
      <div className="mb-8 rounded-xl border border-[#D5E1E3] dark:border-[#22222C] p-4 text-sm text-slate-600 dark:text-zinc-400">
        Axion Assist uses passwordless sign-in. Enter your email below and we’ll send a one-time link — no password to reset.
        Signed up with GitHub or Google? Use that button instead.
      </div>
      <AuthForm mode="login" />
      <p className="mt-6 text-sm"><Link href="/login" className="text-[#008A7E] dark:text-[#00E5D1]">← Back to log in</Link></p>
    </div>
  );
}
