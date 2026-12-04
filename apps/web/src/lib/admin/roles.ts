/** Oculon Studio team (admin panel) roles. Shared by server, proxy and client. */
export type AdminRole = "master_admin" | "agents_admin";

export const ADMIN_ROLE_LABEL: Record<AdminRole, string> = {
  master_admin: "Owner",
  agents_admin: "Admin",
};

/** Admin sections only the master admin (Ni Admin) can open. Everything else is shared. */
export const MASTER_ONLY_PREFIXES = ["/admin/team", "/admin/audit"];

export function canAccess(role: AdminRole, pathname: string) {
  if (role === "master_admin") return true;
  return !MASTER_ONLY_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + "/"));
}

/** Panel label from a first name: "Nigel" -> "Ni Admin", "Omid" -> "Om Admin". */
export const adminLabel = (firstName: string) => `${firstName.trim().slice(0, 2)} Admin`;

export const ADMIN_COOKIE = "axion_admin";
export const ADMIN_SESSION_HOURS = 12;
