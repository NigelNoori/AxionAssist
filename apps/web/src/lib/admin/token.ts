import type { AdminRole } from "./roles";
import { signToken, verifyToken } from "@/lib/auth/signed-token";

export interface AdminTokenPayload {
  sub: string; // admin id (db uuid or "env:master" / "env:agents")
  email: string;
  name: string;
  role: AdminRole;
  exp: number; // unix seconds
}

export const signAdminToken = (payload: AdminTokenPayload) => signToken("admin", payload);

export async function verifyAdminToken(token: string | undefined | null) {
  const p = await verifyToken<AdminTokenPayload>("admin", token);
  if (!p || (p.role !== "master_admin" && p.role !== "agents_admin")) return null;
  return p;
}
