import "server-only";
import { and, eq, isNull, ne } from "drizzle-orm";
import { getDb, passwordResetTokens, sessions, users } from "@axion/db";
import { hashPassword } from "./password";

/** A session issued (iat, unix seconds) before the last password change is no longer valid. */
export function sessionStillValid(passwordChangedAt: Date | null | undefined, iat: number | undefined) {
  if (!passwordChangedAt) return true;
  if (!iat) return false;
  return iat * 1000 >= passwordChangedAt.getTime() - 1000;
}

/**
 * Set a user's password. Signs out their other sessions (keepSessionToken = the current device's
 * Auth.js session, if any) and voids unused reset links.
 */
export async function setUserPassword(userId: string, newPassword: string, opts: { mustChange?: boolean; keepSessionToken?: string } = {}) {
  const db = getDb();
  if (!db) throw new Error("No database");
  const now = new Date();
  await db
    .update(users)
    .set({ passwordHash: await hashPassword(newPassword), passwordChangedAt: now, mustChangePassword: !!opts.mustChange, updatedAt: now })
    .where(eq(users.id, userId));
  await db
    .delete(sessions)
    .where(opts.keepSessionToken ? and(eq(sessions.userId, userId), ne(sessions.sessionToken, opts.keepSessionToken)) : eq(sessions.userId, userId));
  await db.update(passwordResetTokens).set({ usedAt: now }).where(and(eq(passwordResetTokens.userId, userId), isNull(passwordResetTokens.usedAt)));
  return now;
}
