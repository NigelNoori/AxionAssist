import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = { title: "Trouble signing in" };

export default function ForgotPasswordPage() {
  return (
    <div>
      <div className="mb-8 rounded-xl border border-[#D5E1E3] dark:border-[#22222C] p-4 text-sm text-slate-600 dark:text-zinc-400">
        Forgot your password? Choose <b>Email link</b> below and we’ll send you a one-time sign-in link — no password needed.
        To set a new password, call or email us and we’ll reset it for you.
      </div>
      <AuthForm />
      <p className="mt-6 text-sm"><Link href="/login" className="text-[#008A7E] dark:text-[#00E5D1]">← Back to log in</Link></p>
    </div>
  );
}
