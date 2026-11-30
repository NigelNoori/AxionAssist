"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { signIn, signOut } from "./index";
import { authConfigured, enabledProviders } from "./config";

export async function signInWithProvider(provider: "github" | "google", formData: FormData) {
  const redirectTo = String(formData.get("callbackUrl") || "/dashboard");
  if (!authConfigured || !enabledProviders[provider]) redirect("/dashboard?demo=1");
  await signIn(provider, { redirectTo });
}

export async function signInWithEmail(_prev: { error?: string } | undefined, formData: FormData) {
  const email = z.string().trim().email().safeParse(formData.get("email"));
  if (!email.success) return { error: "Enter a valid email address." };
  if (!authConfigured || !enabledProviders.email) redirect("/verify-email?demo=1");
  await signIn("resend", { email: email.data, redirectTo: String(formData.get("callbackUrl") || "/dashboard") });
  return {};
}

export async function signOutAction() {
  if (!authConfigured) redirect("/");
  await signOut({ redirectTo: "/" });
}
