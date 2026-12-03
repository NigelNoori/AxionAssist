"use server";

import { cookies, headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { getDb, users, workspaces } from "@axion/db";
import { getViewer } from "@/lib/auth/session";
import { setUserPassword } from "@/lib/auth/account-security";
import { setClientCookie } from "@/lib/auth/client-cookie";
import { CLIENT_COOKIE, verifyClientToken } from "@/lib/auth/client-session";
import { verifyPassword } from "@/lib/auth/password";
import { checkNewPassword } from "@/lib/auth/password-policy";
import { rateLimit } from "@/lib/rate-limit";
import { NOTIFICATION_KEYS } from "@/lib/account-shared";

export type Result = { ok: true; demo?: boolean; message?: string } | { ok: false; error: string };

const phone = z.string().trim().max(40).regex(/^[\d\s()+.-]*$/, "Enter a valid phone number.");

/** Client: your name and the mobile for urgent alerts. */
export async function updateMyProfile(input: { name: string; alertPhone: string }): Promise<Result> {
  const p = z.object({ name: z.string().trim().min(2, "Enter your name.").max(120), alertPhone: phone }).safeParse(input);
  if (!p.success) return { ok: false, error: p.error.issues[0].message };
  const viewer = await getViewer();
  if (viewer.demo) return { ok: true, demo: true };
  await getDb()!.update(users).set({ name: p.data.name, alertPhone: p.data.alertPhone || null, updatedAt: new Date() }).where(eq(users.id, viewer.user.id));
  revalidatePath("/dashboard", "layout");
  return { ok: true };
}

/** Client: business details. Owners and admins of the workspace only. */
export async function updateMyBusiness(input: { name: string; phone: string; address: string }): Promise<Result> {
  const p = z.object({ name: z.string().trim().min(2, "Enter the business name.").max(160), phone, address: z.string().trim().max(300) }).safeParse(input);
  if (!p.success) return { ok: false, error: p.error.issues[0].message };
  const viewer = await getViewer();
  if (viewer.role === "member") return { ok: false, error: "Only the business owner can change these details." };
  if (viewer.demo) return { ok: true, demo: true };
  await getDb()!
    .update(workspaces)
    .set({ name: p.data.name, phone: p.data.phone || null, address: p.data.address || null, updatedAt: new Date() })
    .where(eq(workspaces.id, viewer.workspace.id));
  revalidatePath("/dashboard", "layout");
  return { ok: true };
}

/** Client: how they want to be alerted. */
export async function updateMyNotifications(prefs: Record<string, boolean>): Promise<Result> {
  const clean = Object.fromEntries(NOTIFICATION_KEYS.map((k) => [k, !!prefs[k]]));
  const viewer = await getViewer();
  if (viewer.demo) return { ok: true, demo: true };
  await getDb()!.update(users).set({ notificationPrefs: clean, updatedAt: new Date() }).where(eq(users.id, viewer.user.id));
  return { ok: true };
}

/**
 * Client: change (or set, for Google/email-link users) their password.
 * Signs out every other device; this one stays signed in.
 */
export async function changeMyPassword(input: { current: string; next: string; confirm: string }): Promise<Result> {
  const viewer = await getViewer();
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (!rateLimit(`pw-change:${viewer.user.id}:${ip}`, 6, 15 * 60_000).ok) return { ok: false, error: "Too many attempts. Try again in 15 minutes." };
  if (input.next !== input.confirm) return { ok: false, error: "The new passwords don’t match." };
  const policy = checkNewPassword(input.next, { email: viewer.user.email, current: input.current });
  if (policy) return { ok: false, error: policy };
  if (viewer.demo) return { ok: true, demo: true };

  const db = getDb()!;
  const [u] = await db.select({ hash: users.passwordHash }).from(users).where(eq(users.id, viewer.user.id)).limit(1);
  if (u?.hash && !(await verifyPassword(input.current, u.hash))) return { ok: false, error: "Your current password is wrong." };

  const jar = await cookies();
  const authSession = jar.get("__Secure-authjs.session-token")?.value ?? jar.get("authjs.session-token")?.value;
  await setUserPassword(viewer.user.id, input.next, { keepSessionToken: authSession });
  // Keep this device signed in if it uses the password session.
  if (await verifyClientToken(jar.get(CLIENT_COOKIE)?.value)) await setClientCookie(viewer.user.id);
  return { ok: true, message: "Password changed. Your other devices have been signed out." };
}
