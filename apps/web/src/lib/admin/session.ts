import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { getDb, users } from "@axion/db";
import { sessionStillValid } from "@/lib/auth/account-security";
import { ADMIN_COOKIE, canAccess, type AdminRole } from "./roles";
import { verifyAdminToken, type AdminTokenPayload } from "./token";

export type AdminViewer = AdminTokenPayload & {
  /** True when the account lives in the database (so its profile and password can be changed here). */
  editable: boolean;
  mustChangePassword: boolean;
};

export async function getAdmin(): Promise<AdminViewer | null> {
  const jar = await cookies();
  const t = await verifyAdminToken(jar.get(ADMIN_COOKIE)?.value);
  if (!t) return null;
  if (t.sub.startsWith("env:")) return { ...t, editable: false, mustChangePassword: false };
  const db = getDb();
  if (!db) return { ...t, editable: false, mustChangePassword: false };
  // Re-check the account on every request: role changes, suspensions and password changes apply at once.
  const [u] = await db
    .select({ name: users.name, email: users.email, role: users.platformRole, suspendedAt: users.suspendedAt, passwordChangedAt: users.passwordChangedAt, mustChange: users.mustChangePassword })
    .from(users)
    .where(eq(users.id, t.sub))
    .limit(1);
  if (!u || u.suspendedAt || (u.role !== "master_admin" && u.role !== "agents_admin")) return null;
  if (!sessionStillValid(u.passwordChangedAt, t.iat)) return null;
  return { ...t, name: u.name ?? u.email, email: u.email, role: u.role, editable: true, mustChangePassword: u.mustChange };
}

/** Use at the top of every admin page/action. Redirects to login or overview when not allowed. */
export async function requireAdmin(opts: { path?: string; role?: AdminRole } = {}) {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  if (opts.role === "master_admin" && admin.role !== "master_admin") redirect("/admin?denied=1");
  if (opts.path && !canAccess(admin.role, opts.path)) redirect("/admin?denied=1");
  return admin;
}

export const requireMasterAdmin = (path?: string) => requireAdmin({ role: "master_admin", path });
