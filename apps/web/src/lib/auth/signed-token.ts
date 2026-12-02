/**
 * Small signed token: base64url(JSON payload) + "." + base64url(HMAC-SHA256).
 * Web Crypto only, so it works in the proxy and in server code.
 * Used for the admin session and the client username/password session.
 */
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
  return s || "dev-only-session-secret-change-me";
}

async function key() {
  return crypto.subtle.importKey("raw", enc.encode(secret()), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}

/** `purpose` is mixed into the signed body so an admin token can't be used as a client token (and vice versa). */
export async function signToken<T extends { exp: number }>(purpose: string, payload: T) {
  const body = b64url(enc.encode(JSON.stringify({ ...payload, pur: purpose })));
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", await key(), enc.encode(body)));
  return `${body}.${b64url(sig)}`;
}

export async function verifyToken<T extends { exp: number }>(purpose: string, token: string | undefined | null): Promise<T | null> {
  if (!token) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  try {
    const ok = await crypto.subtle.verify("HMAC", await key(), fromB64url(sig), enc.encode(body));
    if (!ok) return null;
    const payload = JSON.parse(new TextDecoder().decode(fromB64url(body))) as T & { pur?: string };
    if (payload.pur !== purpose || payload.exp * 1000 < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}
