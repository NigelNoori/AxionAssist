/** Axion Assist team (admin panel) roles. Shared by server, proxy and client. */
export type AdminRole = "master_admin" | "agents_admin";

export const ADMIN_ROLE_LABEL: Record<AdminRole, string> = {
  master_admin: "Master admin",
  agents_admin: "Agents admin",
};

/** Admin sections only the master admin can open. Everything else is shared. */
export const MASTER_ONLY_PREFIXES = ["/admin/billing", "/admin/team", "/admin/audit", "/admin/settings"];

export function canAccess(role: AdminRole, pathname: string) {
  if (role === "master_admin") return true;
  return !MASTER_ONLY_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + "/"));
}

export const ADMIN_COOKIE = "axion_admin";
export const ADMIN_SESSION_HOURS = 12;
