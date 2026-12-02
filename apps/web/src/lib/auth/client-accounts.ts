import "server-only";
import { eq, or } from "drizzle-orm";
import { getDb, users } from "@axion/db";

export interface ClientPasswordAccount {
  id: string;
  passwordHash: string;
}

/** Review account from env, used when there's no database (demo mode). */
function envReviewer(login: string): ClientPasswordAccount | null {
  const u = process.env.CLIENT_REVIEW_USERNAME?.toLowerCase();
  const e = process.env.CLIENT_REVIEW_EMAIL?.toLowerCase();
  const h = process.env.CLIENT_REVIEW_PASSWORD_HASH;
  if (!h || (login !== u && login !== e)) return null;
  return { id: "env:reviewer", passwordHash: h };
}

/** Find a client (not an admin) by username or email that has a password set. */
export async function findClientForPassword(login: string): Promise<ClientPasswordAccount | null> {
  const l = login.trim().toLowerCase();
  const db = getDb();
  if (db) {
    const [u] = await db
      .select({ id: users.id, hash: users.passwordHash, role: users.platformRole, suspended: users.suspendedAt })
      .from(users)
      .where(or(eq(users.email, l), eq(users.username, l)))
      .limit(1);
    return u && u.role === "user" && u.hash && !u.suspended ? { id: u.id, passwordHash: u.hash } : null;
  }
  return envReviewer(l);
}
