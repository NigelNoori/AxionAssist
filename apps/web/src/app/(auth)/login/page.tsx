import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = { title: "Client login" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ callbackUrl?: string; error?: string }> }) {
  const { callbackUrl, error } = await searchParams;
  return (
    <>
      {error && (
        <p role="alert" className="mb-6 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm text-amber-800 dark:text-amber-200">
          {error === "suspended" ? "This account is suspended. Contact support." : error === "no_workspace" ? "We couldn’t find a client account for that email. Use the email from your invite, or contact us." : error === "signed_out" ? "Your password was changed, so you were signed out. Please sign in again." : error === "password_reset" ? "Your password has been reset. Sign in with your new password." : "Sign-in failed. Please try again."}
        </p>
      )}
      <AuthForm callbackUrl={callbackUrl?.startsWith("/") ? callbackUrl : "/dashboard"} />
    </>
  );
}
