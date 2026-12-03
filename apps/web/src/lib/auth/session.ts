import "server-only";
import { redirect } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { getDb, workspaceMembers, workspaces, users } from "@axion/db";
import { cookies } from "next/headers";
import { auth } from "./index";
import { CLIENT_COOKIE, verifyClientToken } from "./client-session";
import { authConfigured, demoMode } from "./config";
import { sessionStillValid } from "./account-security";
import { DEMO_USER, DEMO_WORKSPACE } from "@/lib/demo-data";

export type Role = "owner" | "admin" | "member";

export interface Viewer {
  demo: boolean;
  user: {
    id: string;
    name: string;
    email: string;
    image?: string | null;
    hasPassword?: boolean;
    mustChangePassword?: boolean;
    alertPhone?: string | null;
    notificationPrefs?: Record<string, boolean> | null;
  };
  workspace: { id: string; name: string; slug: string; plan: string; creditBalance: number; phone?: string | null; address?: string | null };
  role: Role;
}

/**
 * Resolve the signed-in user + active workspace for dashboard pages.
 * Every server action/route that touches workspace data must call this
 * (or requireRole) and scope queries by viewer.workspace.id.
 */
export async function getViewer(): Promise<Viewer> {
  if (demoMode || !authConfigured) {
    return { demo: true, user: DEMO_USER, workspace: DEMO_WORKSPACE, role: "owner" };
  }
  const session = await auth();
  let userId = session?.user?.id;
  let tokenIat: number | undefined;
  let viaPasswordCookie = false;
  if (!userId) {
    // Username/password sign-in uses its own signed cookie.
    const t = await verifyClientToken((await cookies()).get(CLIENT_COOKIE)?.value);
    if (t && !t.sub.startsWith("env:")) {
      userId = t.sub;
      tokenIat = t.iat;
      viaPasswordCookie = true;
    }
  }
  if (!userId) redirect("/login");

  const db = getDb()!;
  const [row] = await db
    .select({
      user: users,
      workspace: workspaces,
      role: workspaceMembers.role,
    })
    .from(workspaceMembers)
    .innerJoin(workspaces, eq(workspaces.id, workspaceMembers.workspaceId))
    .innerJoin(users, eq(users.id, workspaceMembers.userId))
    .where(eq(workspaceMembers.userId, userId))
    .limit(1);

  if (!row) redirect("/login?error=no_workspace");
  if (row.user.suspendedAt) redirect("/login?error=suspended");
  // A password change signs out older password sessions.
  if (viaPasswordCookie && !sessionStillValid(row.user.passwordChangedAt, tokenIat)) redirect("/login?error=signed_out");

  return {
    demo: false,
    user: {
      id: row.user.id,
      name: row.user.name ?? row.user.email,
      email: row.user.email,
      image: row.user.image,
      hasPassword: !!row.user.passwordHash,
      mustChangePassword: row.user.mustChangePassword,
      alertPhone: row.user.alertPhone,
      notificationPrefs: row.user.notificationPrefs,
    },
    workspace: {
      id: row.workspace.id,
      name: row.workspace.name,
      slug: row.workspace.slug,
      plan: row.workspace.plan,
      creditBalance: row.workspace.creditBalance,
      phone: row.workspace.phone,
      address: row.workspace.address,
    },
    role: row.role,
  };
}

const RANK: Record<Role, number> = { member: 1, admin: 2, owner: 3 };

export async function requireRole(min: Role) {
  const viewer = await getViewer();
  if (RANK[viewer.role] < RANK[min]) throw new Error("Forbidden");
  return viewer;
}

/** Check membership for an arbitrary workspace id (e.g. from a URL or API body). */
export async function assertMember(workspaceId: string, userId: string) {
  const db = getDb();
  if (!db) return;
  const [m] = await db
    .select({ role: workspaceMembers.role })
    .from(workspaceMembers)
    .where(and(eq(workspaceMembers.workspaceId, workspaceId), eq(workspaceMembers.userId, userId)))
    .limit(1);
  if (!m) throw new Error("Forbidden");
  return m.role;
}
