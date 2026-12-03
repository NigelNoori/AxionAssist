"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { rateLimit } from "@/lib/rate-limit";
import { findAdminByEmail } from "./accounts";
import { verifyPassword } from "@/lib/auth/password";
import { ADMIN_COOKIE } from "./roles";
import { setAdminCookie } from "./cookie";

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

  await setAdminCookie(account);
  redirect("/admin");
}

export async function adminLogout() {
  (await cookies()).delete(ADMIN_COOKIE);
  redirect("/admin/login");
}
