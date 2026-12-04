// Creates (or updates) a client login with username + password and links it to a business workspace.
// Usage:
//   DATABASE_URL=... CLIENT_EMAIL=reviewer@oculonstudio.com CLIENT_USERNAME=reviewer \
//   CLIENT_PASSWORD='...' CLIENT_BUSINESS="Bow River Plumbing & Heating" \
//   node scripts/seed-client.mjs
import { randomBytes, scryptSync } from "node:crypto";
import postgres from "postgres";

const url = process.env.DATABASE_DIRECT_URL ?? process.env.DATABASE_URL;
const { CLIENT_EMAIL: email, CLIENT_USERNAME: username, CLIENT_PASSWORD: password } = process.env;
const business = process.env.CLIENT_BUSINESS ?? "Review Business";
if (!url) throw new Error("DATABASE_URL is not set");
if (!email || !username || !password) throw new Error("Set CLIENT_EMAIL, CLIENT_USERNAME and CLIENT_PASSWORD");
if (password.length < 12) throw new Error("Password must be at least 12 characters");

const N = 16384, r = 8, p = 1;
const salt = randomBytes(16);
const hash = `scrypt$${N}$${r}$${p}$${salt.toString("base64")}$${scryptSync(password, salt, 64, { N, r, p, maxmem: 64 * 1024 * 1024 }).toString("base64")}`;
const slug = business.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48) || "client";

const sql = postgres(url, { max: 1 });
const [user] = await sql`
  INSERT INTO users (email, username, name, password_hash, platform_role, email_verified)
  VALUES (${email.toLowerCase()}, ${username.toLowerCase()}, ${username}, ${hash}, 'user', now())
  ON CONFLICT (email) DO UPDATE SET username = EXCLUDED.username, password_hash = EXCLUDED.password_hash
  RETURNING id`;
let [ws] = await sql`SELECT id FROM workspaces WHERE slug = ${slug}`;
if (!ws) [ws] = await sql`INSERT INTO workspaces (name, slug, owner_id, plan) VALUES (${business}, ${slug}, ${user.id}, 'pro') RETURNING id`;
await sql`
  INSERT INTO workspace_members (workspace_id, user_id, role) VALUES (${ws.id}, ${user.id}, 'owner')
  ON CONFLICT DO NOTHING`;
console.log(`✓ client ${username} <${email}> → ${business}`);
await sql.end();
