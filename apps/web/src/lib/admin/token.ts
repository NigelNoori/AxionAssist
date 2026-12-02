/**
 * Signed admin session token: base64url(JSON payload) + "." + base64url(HMAC-SHA256).
 * Uses Web Crypto so it works in both the proxy and server code.
 */
import type { AdminRole } from "./roles";

export interface AdminTokenPayload {
  sub: string; // admin id (db uuid or "env:master" / "env:agents")
  email: string;
  name: string;
  role: AdminRole;
  exp: number; // unix seconds
}

const enc = new TextEncoder();

function b64url(bytes: Uint8Array) {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function fromB64url(s: string) {
  const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

function secret() {
  const s = process.env.ADMIN_SESSION_SECRET || process.env.AUTH_SECRET;
  if (!s && process.env.NODE_ENV === "production") throw new Error("ADMIN_SESSION_SECRET or AUTH_SECRET must be set in production");
  return s || "dev-only-admin-secret-change-me";
}

async function key() {
  return crypto.subtle.importKey("raw", enc.encode(secret()), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}

export async function signAdminToken(payload: AdminTokenPayload) {
  const body = b64url(enc.encode(JSON.stringify(payload)));
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", await key(), enc.encode(body)));
  return `${body}.${b64url(sig)}`;
}

export async function verifyAdminToken(token: string | undefined | null): Promise<AdminTokenPayload | null> {
  if (!token) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  try {
    const ok = await crypto.subtle.verify("HMAC", await key(), fromB64url(sig), enc.encode(body));
    if (!ok) return null;
    const payload = JSON.parse(new TextDecoder().decode(fromB64url(body))) as AdminTokenPayload;
    if (payload.exp * 1000 < Date.now()) return null;
    if (payload.role !== "master_admin" && payload.role !== "agents_admin") return null;
    return payload;
  } catch {
    return null;
  }
}
