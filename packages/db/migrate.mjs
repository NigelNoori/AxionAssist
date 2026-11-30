// Applies SQL migrations in ./migrations. Uses the DIRECT Postgres URL (not PgBouncer).
import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";
import { fileURLToPath } from "node:url";
import path from "node:path";

const url = process.env.DATABASE_DIRECT_URL ?? process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_DIRECT_URL is not set");
const client = postgres(url, { max: 1 });
await client`CREATE EXTENSION IF NOT EXISTS vector`;
await migrate(drizzle(client), { migrationsFolder: path.join(path.dirname(fileURLToPath(import.meta.url)), "migrations") });
await client.end();
console.log("✓ migrations applied");
