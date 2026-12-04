import type { Metadata } from "next";
import Link from "next/link";
import { ForgotPasswordForm } from "@/components/account/ResetForms";

export const metadata: Metadata = { title: "Forgot password" };

export default function ForgotPasswordPage() {
  return (
    <div>
      <h1 className="font-heading text-3xl font-semibold">Forgot your password?</h1>
      <p className="mt-2 mb-6 text-sm text-slate-600 dark:text-zinc-400">Enter the email you sign in with and we’ll send you a link to choose a new password.</p>
      <ForgotPasswordForm />
      <p className="mt-6 text-sm text-slate-600 dark:text-zinc-400">
        You can also sign in with an <Link href="/login" className="text-[#007A70] dark:text-[#00E5D1]">email link or Google</Link> — no password needed.
      </p>
    </div>
  );
}
