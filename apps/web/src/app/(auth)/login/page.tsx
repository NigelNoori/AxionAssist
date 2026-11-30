import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = { title: "Log in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ callbackUrl?: string; error?: string }> }) {
  const { callbackUrl, error } = await searchParams;
  return (
    <>
      {error && (
        <p role="alert" className="mb-6 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm text-amber-800 dark:text-amber-200">
          {error === "suspended" ? "This account is suspended. Contact support." : "Sign-in failed. Please try again."}
        </p>
      )}
      <AuthForm mode="login" callbackUrl={callbackUrl?.startsWith("/") ? callbackUrl : "/dashboard"} />
    </>
  );
}
