"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { rateLimit } from "@/lib/rate-limit";
import { signIn, signOut } from "./index";
import { authConfigured, enabledProviders } from "./config";
import { findClientForPassword } from "./client-accounts";
import { CLIENT_COOKIE, CLIENT_SESSION_DAYS, signClientToken } from "./client-session";
import { verifyPassword } from "./password";

const safeCallback = (v: FormDataEntryValue | null) => {
  const s = String(v || "/dashboard");
  return s.startsWith("/") && !s.startsWith("//") ? s : "/dashboard";
};

export async function signInWithProvider(provider: "google", formData: FormData) {
  const redirectTo = safeCallback(formData.get("callbackUrl"));
  if (!authConfigured || !enabledProviders[provider]) redirect("/dashboard?demo=1");
  await signIn(provider, { redirectTo });
}

export async function signInWithEmail(_prev: { error?: string } | undefined, formData: FormData) {
  const email = z.string().trim().email().safeParse(formData.get("email"));
  if (!email.success) return { error: "Enter a valid email address." };
  if (!authConfigured || !enabledProviders.email) redirect("/verify-email?demo=1");
  await signIn("resend", { email: email.data, redirectTo: safeCallback(formData.get("callbackUrl")) });
  return {};
}

/** Username (or email) + password sign-in for client accounts. */
export async function signInWithPassword(_prev: { error?: string } | undefined, formData: FormData) {
  const parsed = z
    .object({ login: z.string().trim().min(2).max(200), password: z.string().min(1).max(200) })
    .safeParse({ login: formData.get("login"), password: formData.get("password") });
  if (!parsed.success) return { error: "Enter your username and password." };

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (!rateLimit(`client-login:${ip}`, 10, 15 * 60_000).ok) return { error: "Too many attempts. Try again in 15 minutes." };

  const account = await findClientForPassword(parsed.data.login);
  const ok = await verifyPassword(parsed.data.password, account?.passwordHash ?? "scrypt$16384$8$1$AAAAAAAAAAAAAAAAAAAAAA==$AAAA");
  if (!account || !ok) return { error: "Wrong username or password." };

  (await cookies()).set(CLIENT_COOKIE, await signClientToken(account.id), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: CLIENT_SESSION_DAYS * 86400,
  });
  redirect(safeCallback(formData.get("callbackUrl")));
}

export async function signOutAction() {
  (await cookies()).delete(CLIENT_COOKIE);
  if (!authConfigured) redirect("/");
  await signOut({ redirectTo: "/" });
}
