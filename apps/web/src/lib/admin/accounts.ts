import "server-only";
import { eq, inArray } from "drizzle-orm";
import { getDb, users, workspaceMembers, workspaces } from "@axion/db";
import type { AdminRole } from "./roles";

export interface AdminAccount {
  id: string;
  email: string;
  /** First name, e.g. "Nigel". Shown as "Ni Admin" in the panel. */
  name: string;
  role: AdminRole;
  passwordHash: string;
}

/** Fallback accounts from env (used when no database is configured). */
function envAccounts(): AdminAccount[] {
  const list: AdminAccount[] = [];
  const m = process.env.ADMIN_MASTER_EMAIL, mh = process.env.ADMIN_MASTER_PASSWORD_HASH;
  const a = process.env.ADMIN_AGENTS_EMAIL, ah = process.env.ADMIN_AGENTS_PASSWORD_HASH;
  if (m && mh) list.push({ id: "env:master", email: m.toLowerCase(), name: process.env.ADMIN_MASTER_NAME || "Nigel", role: "master_admin", passwordHash: mh });
  if (a && ah) list.push({ id: "env:agents", email: a.toLowerCase(), name: process.env.ADMIN_AGENTS_NAME || "Omid", role: "agents_admin", passwordHash: ah });
  return list;
}

export async function findAdminByEmail(email: string): Promise<AdminAccount | null> {
  const e = email.trim().toLowerCase();
  const db = getDb();
  if (db) {
    const [u] = await db
      .select()
      .from(users)
      .where(eq(users.email, e))
      .limit(1);
    if (u && (u.platformRole === "master_admin" || u.platformRole === "agents_admin") && u.passwordHash && !u.suspendedAt) {
      return { id: u.id, email: u.email, name: u.name ?? u.email, role: u.platformRole, passwordHash: u.passwordHash };
    }
  }
  return envAccounts().find((x) => x.email === e) ?? null;
}

/** Client logins (people who sign in to /dashboard), for the admin Clients page. */
export async function listClientLogins() {
  const db = getDb();
  if (!db) return null;
  return db
    .select({ id: users.id, name: users.name, email: users.email, username: users.username, hasPassword: users.passwordHash, mustChange: users.mustChangePassword, business: workspaces.name })
    .from(users)
    .leftJoin(workspaceMembers, eq(workspaceMembers.userId, users.id))
    .leftJoin(workspaces, eq(workspaces.id, workspaceMembers.workspaceId))
    .where(eq(users.platformRole, "user"))
    .orderBy(workspaces.name);
}

export async function listAdmins() {
  const db = getDb();
  if (!db) return envAccounts().map(({ passwordHash: _ph, ...rest }) => rest);
  return db
    .select({ id: users.id, email: users.email, name: users.name, role: users.platformRole })
    .from(users)
    .where(inArray(users.platformRole, ["master_admin", "agents_admin"]));
}
