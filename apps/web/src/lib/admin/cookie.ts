import "server-only";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, ADMIN_SESSION_HOURS, type AdminRole } from "./roles";
import { signAdminToken } from "./token";

/** Signs the admin in on this device. Server-only: never export this from a "use server" file. */
export async function setAdminCookie(account: { id: string; email: string; name: string; role: AdminRole }) {
  const now = Math.floor(Date.now() / 1000);
  const token = await signAdminToken({ sub: account.id, email: account.email, name: account.name, role: account.role, iat: now, exp: now + ADMIN_SESSION_HOURS * 3600 });
  (await cookies()).set(ADMIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: ADMIN_SESSION_HOURS * 3600,
  });
}
