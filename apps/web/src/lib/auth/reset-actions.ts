"use server";

import { createHash, randomBytes } from "node:crypto";
import { headers } from "next/headers";
import { and, eq, gt, isNull, or } from "drizzle-orm";
import { z } from "zod";
import { getDb, passwordResetTokens, users } from "@axion/db";
import { escapeHtml, sendEmail } from "@/lib/email/send";
import { rateLimit } from "@/lib/rate-limit";
import { SITE } from "@/lib/site";
import { setUserPassword } from "./account-security";
import { checkNewPassword } from "./password-policy";

type Result = { ok: true; demo?: boolean; redirectTo?: string } | { ok: false; error: string };
const RESET_MINUTES = 60;
const sha256 = (s: string) => createHash("sha256").update(s).digest("hex");

/**
 * Email a one-time reset link (valid 1 hour) to a client or admin who has a password.
 * Always answers the same way, so it never reveals whether an email has an account.
 */
export async function requestPasswordReset(input: { email: string }): Promise<Result> {
  const email = z.string().trim().toLowerCase().email().safeParse(input.email);
  if (!email.success) return { ok: false, error: "Enter a valid email address." };
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (!rateLimit(`pw-reset:${ip}`, 5, 15 * 60_000).ok || !rateLimit(`pw-reset:${email.data}`, 3, 60 * 60_000).ok) {
    return { ok: false, error: "Too many requests. Try again later." };
  }
  const db = getDb();
  if (!db) return { ok: true, demo: true };

  const [u] = await db
    .select({ id: users.id, name: users.name, hash: users.passwordHash, suspended: users.suspendedAt })
    .from(users)
    .where(or(eq(users.email, email.data), eq(users.username, email.data)))
    .limit(1);
  if (u && u.hash && !u.suspended) {
    const token = randomBytes(32).toString("base64url");
    await db.insert(passwordResetTokens).values({ userId: u.id, tokenHash: sha256(token), expiresAt: new Date(Date.now() + RESET_MINUTES * 60_000) });
    const link = `${SITE.url}/reset-password?token=${token}`;
    await sendEmail({
      to: email.data,
      subject: `Reset your ${SITE.name} password`,
      html: `<p>Hi ${escapeHtml((u.name ?? "").split(" ")[0] || "there")},</p>
<p>Someone asked to reset the password for your ${SITE.name} account. To choose a new one, open this link within ${RESET_MINUTES} minutes:</p>
<p><a href="${link}">Reset my password</a></p>
<p>If this wasn’t you, ignore this email — your password stays the same.</p><p>— ${SITE.name}</p>`,
    }).catch(() => {});
  }
  return { ok: true };
}

/** Set a new password from a reset link. Signs the person out everywhere. */
export async function resetPasswordWithToken(input: { token: string; next: string; confirm: string }): Promise<Result> {
  if (!input.token || input.token.length > 100) return { ok: false, error: "This reset link isn’t valid." };
  if (input.next !== input.confirm) return { ok: false, error: "The new passwords don’t match." };
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (!rateLimit(`pw-reset-use:${ip}`, 10, 15 * 60_000).ok) return { ok: false, error: "Too many attempts. Try again later." };
  const db = getDb();
  if (!db) {
    const policy = checkNewPassword(input.next);
    return policy ? { ok: false, error: policy } : { ok: true, demo: true, redirectTo: "/login?error=password_reset" };
  }
  const [t] = await db
    .select({ id: passwordResetTokens.id, userId: passwordResetTokens.userId, email: users.email, role: users.platformRole })
    .from(passwordResetTokens)
    .innerJoin(users, eq(users.id, passwordResetTokens.userId))
    .where(and(eq(passwordResetTokens.tokenHash, sha256(input.token)), isNull(passwordResetTokens.usedAt), gt(passwordResetTokens.expiresAt, new Date())))
    .limit(1);
  if (!t) return { ok: false, error: "This reset link has expired or was already used. Ask for a new one." };
  const policy = checkNewPassword(input.next, { email: t.email });
  if (policy) return { ok: false, error: policy };
  await setUserPassword(t.userId, input.next); // also marks every unused link (this one included) as used
  return { ok: true, redirectTo: t.role === "user" ? "/login?error=password_reset" : "/admin/login?reset=1" };
}
