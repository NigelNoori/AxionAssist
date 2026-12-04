// Creates or updates the two Oculon Studio admin accounts in the database.
// Usage:
//   DATABASE_URL=... \
//   ADMIN_MASTER_EMAIL=nigel@oculonstudio.com ADMIN_MASTER_PASSWORD='...' \
//   ADMIN_AGENTS_EMAIL=omid@oculonstudio.com ADMIN_AGENTS_PASSWORD='...' \
//   node scripts/seed-admins.mjs
// Passwords are hashed with scrypt; plain passwords are never stored.
import { randomBytes, scryptSync } from "node:crypto";
import postgres from "postgres";

const url = process.env.DATABASE_DIRECT_URL ?? process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is not set");

function hash(pw) {
  const N = 16384, r = 8, p = 1;
  const salt = randomBytes(16);
  const h = scryptSync(pw, salt, 64, { N, r, p, maxmem: 64 * 1024 * 1024 });
  return `scrypt$${N}$${r}$${p}$${salt.toString("base64")}$${h.toString("base64")}`;
}

const accounts = [
  { email: process.env.ADMIN_MASTER_EMAIL, password: process.env.ADMIN_MASTER_PASSWORD, name: process.env.ADMIN_MASTER_NAME ?? "Nigel", role: "master_admin" },
  { email: process.env.ADMIN_AGENTS_EMAIL, password: process.env.ADMIN_AGENTS_PASSWORD, name: process.env.ADMIN_AGENTS_NAME ?? "Omid", role: "agents_admin" },
].filter((a) => a.email && a.password);

if (!accounts.length) throw new Error("Set ADMIN_MASTER_EMAIL/PASSWORD and/or ADMIN_AGENTS_EMAIL/PASSWORD");

const sql = postgres(url, { max: 1 });
for (const a of accounts) {
  if (a.password.length < 12) throw new Error(`Password for ${a.email} must be at least 12 characters`);
  await sql`
    INSERT INTO users (email, name, password_hash, platform_role, email_verified)
    VALUES (${a.email.toLowerCase()}, ${a.name}, ${hash(a.password)}, ${a.role}, now())
    ON CONFLICT (email) DO UPDATE
      SET name = EXCLUDED.name, password_hash = EXCLUDED.password_hash, platform_role = EXCLUDED.platform_role`;
  console.log(`✓ ${a.role}: ${a.email}`);
}
await sql.end();
