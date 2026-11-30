import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

export * from "./schema";
export { schema };

export type Database = PostgresJsDatabase<typeof schema>;

declare global {
  // Re-use the connection across hot reloads in development.
  var __axionDb: Database | undefined;
}

/**
 * Returns a Drizzle client, or `null` when DATABASE_URL isn't set
 * (lets the marketing site and demo dashboard run without a database).
 *
 * DATABASE_URL should point at PgBouncer (transaction mode) on the VPS,
 * so prepared statements are disabled.
 */
export function getDb(): Database | null {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  if (!globalThis.__axionDb) {
    const client = postgres(url, {
      prepare: false,
      max: Number(process.env.DATABASE_POOL_MAX ?? 10),
      ssl: process.env.DATABASE_SSL === "require" ? "require" : undefined,
    });
    globalThis.__axionDb = drizzle(client, { schema });
  }
  return globalThis.__axionDb;
}
