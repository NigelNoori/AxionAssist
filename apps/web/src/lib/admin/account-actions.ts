"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { and, eq, ne } from "drizzle-orm";
import { z } from "zod";
import { getDb, users } from "@axion/db";
import { setUserPassword } from "@/lib/auth/account-security";
import { verifyPassword } from "@/lib/auth/password";
import { checkNewPassword, makeTempPassword } from "@/lib/auth/password-policy";
import { rateLimit } from "@/lib/rate-limit";
import { setAdminCookie } from "./cookie";
import { getAdmin } from "./session";

type Result = { ok: true; demo?: boolean; message?: string; tempPassword?: string } | { ok: false; error: string };
const NOT_EDITABLE = "This login is set in the server settings, so it can’t be changed here. Connect the database and run the admin setup to manage it in the panel.";

async function me() {
  const a = await getAdmin();
  if (!a) throw new Error("Unauthorized");
  return a;
}

/** Any admin: change their own first name (shown as "Ni Admin" / "Om Admin"). */
export async function updateMyAdminName(input: { name: string }): Promise<Result> {
  const admin = await me();
  const p = z.string().trim().min(2, "Enter your first name.").max(40).safeParse(input.name);
  if (!p.success) return { ok: false, error: p.error.issues[0].message };
  if (!admin.editable) return getDb() ? { ok: false, error: NOT_EDITABLE } : { ok: true, demo: true };
  await getDb()!.update(users).set({ name: p.data, updatedAt: new Date() }).where(eq(users.id, admin.sub));
  await setAdminCookie({ id: admin.sub, email: admin.email, name: p.data, role: admin.role });
  revalidatePath("/admin", "layout");
  return { ok: true };
}

/** Any admin: change their own password. Other devices are signed out; this one stays in. */
export async function changeMyAdminPassword(input: { current: string; next: string; confirm: string }): Promise<Result> {
  const admin = await me();
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (!rateLimit(`admin-pw:${admin.sub}:${ip}`, 6, 15 * 60_000).ok) return { ok: false, error: "Too many attempts. Try again in 15 minutes." };
  if (input.next !== input.confirm) return { ok: false, error: "The new passwords don’t match." };
  const policy = checkNewPassword(input.next, { email: admin.email, current: input.current });
  if (policy) return { ok: false, error: policy };
  if (!admin.editable) return getDb() ? { ok: false, error: NOT_EDITABLE } : { ok: true, demo: true };
  const db = getDb()!;
  const [u] = await db.select({ hash: users.passwordHash }).from(users).where(eq(users.id, admin.sub)).limit(1);
  if (!u?.hash || !(await verifyPassword(input.current, u.hash))) return { ok: false, error: "Your current password is wrong." };
  await setUserPassword(admin.sub, input.next);
  await setAdminCookie({ id: admin.sub, email: admin.email, name: admin.name, role: admin.role });
  revalidatePath("/admin", "layout");
  return { ok: true, message: "Password changed. Your other devices have been signed out." };
}

async function requireOwner() {
  const admin = await me();
  if (admin.role !== "master_admin") throw new Error("Only Ni Admin can do this.");
  return admin;
}

/**
 * Ni Admin only: give a client or Om Admin a temporary password.
 * They must choose their own at next sign-in; all their sessions end now.
 */
export async function resetUserPassword(input: { userId: string }): Promise<Result> {
  const admin = await requireOwner();
  const id = z.string().uuid().safeParse(input.userId);
  const tempPassword = makeTempPassword();
  const db = getDb();
  if (!db || !id.success) return { ok: true, demo: true, tempPassword };
  if (id.data === admin.sub) return { ok: false, error: "Change your own password from Your profile." };
  const [u] = await db.select({ id: users.id }).from(users).where(eq(users.id, id.data)).limit(1);
  if (!u) return { ok: false, error: "That account no longer exists." };
  await setUserPassword(u.id, tempPassword, { mustChange: true });
  return { ok: true, tempPassword, message: "Temporary password set. Give it to them privately — it’s shown only once." };
}

/** Ni Admin only: change someone's sign-in email (signs them out everywhere). */
export async function changeUserEmail(input: { userId: string; email: string }): Promise<Result> {
  const admin = await requireOwner();
  const email = z.string().trim().toLowerCase().email("Enter a valid email address.").max(200).safeParse(input.email);
  if (!email.success) return { ok: false, error: email.error.issues[0].message };
  const id = z.string().uuid().safeParse(input.userId);
  const db = getDb();
  if (!db || !id.success) return { ok: true, demo: true };
  const [taken] = await db.select({ id: users.id }).from(users).where(and(eq(users.email, email.data), ne(users.id, id.data))).limit(1);
  if (taken) return { ok: false, error: "Another account already uses that email." };
  const now = new Date();
  // Changing the email also ends their sessions (passwordChangedAt), so nobody stays signed in under the old address.
  await db.update(users).set({ email: email.data, emailVerified: null, passwordChangedAt: now, updatedAt: now }).where(eq(users.id, id.data));
  if (id.data === admin.sub) await setAdminCookie({ id: admin.sub, email: email.data, name: admin.name, role: admin.role });
  revalidatePath("/admin", "layout");
  return { ok: true, message: "Email changed." };
}
