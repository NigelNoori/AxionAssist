import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, canAccess, type AdminRole } from "./roles";
import { verifyAdminToken, type AdminTokenPayload } from "./token";

export type AdminViewer = AdminTokenPayload;

export async function getAdmin(): Promise<AdminViewer | null> {
  const jar = await cookies();
  return verifyAdminToken(jar.get(ADMIN_COOKIE)?.value);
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
