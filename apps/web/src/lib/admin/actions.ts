"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { rateLimit } from "@/lib/rate-limit";
import { findAdminByEmail } from "./accounts";
import { verifyPassword } from "@/lib/auth/password";
import { ADMIN_COOKIE, ADMIN_SESSION_HOURS } from "./roles";
import { signAdminToken } from "./token";

export async function adminLogin(_prev: { error?: string } | undefined, formData: FormData) {
  const parsed = z
    .object({ email: z.string().trim().email(), password: z.string().min(1).max(200) })
    .safeParse({ email: formData.get("email"), password: formData.get("password") });
  if (!parsed.success) return { error: "Enter your email and password." };

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (!rateLimit(`admin-login:${ip}`, 8, 15 * 60_000).ok) return { error: "Too many attempts. Try again in 15 minutes." };

  const account = await findAdminByEmail(parsed.data.email);
  // Always run a hash check to keep timing similar for unknown emails.
  const ok = await verifyPassword(parsed.data.password, account?.passwordHash ?? "scrypt$16384$8$1$AAAAAAAAAAAAAAAAAAAAAA==$AAAA");
  if (!account || !ok) return { error: "Wrong email or password." };

  const token = await signAdminToken({
    sub: account.id,
    email: account.email,
    name: account.name,
    role: account.role,
    exp: Math.floor(Date.now() / 1000) + ADMIN_SESSION_HOURS * 3600,
  });
  (await cookies()).set(ADMIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: ADMIN_SESSION_HOURS * 3600,
  });
  redirect("/admin");
}

export async function adminLogout() {
  (await cookies()).delete(ADMIN_COOKIE);
  redirect("/admin/login");
}
