import type { Metadata } from "next";
import Link from "next/link";
import { ResetPasswordForm } from "@/components/account/ResetForms";

export const metadata: Metadata = { title: "Choose a new password", robots: { index: false } };

export default async function ResetPasswordPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;
  return (
    <div>
      <h1 className="font-heading text-3xl font-semibold">Choose a new password</h1>
      {token ? (
        <>
          <p className="mt-2 mb-6 text-sm text-slate-600 dark:text-zinc-400">After saving, you’ll be signed out everywhere and can sign in with the new password.</p>
          <ResetPasswordForm token={token} />
        </>
      ) : (
        <p className="mt-4 text-sm">This link is missing its code. <Link href="/forgot-password" className="text-[#008A7E] dark:text-[#00E5D1]">Ask for a new reset link</Link>.</p>
      )}
    </div>
  );
}
