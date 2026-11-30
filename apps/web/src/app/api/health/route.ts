import { sql } from "drizzle-orm";
import { getDb } from "@axion/db";

export const dynamic = "force-dynamic";

/** Used by Docker/Caddy health checks and the deploy workflow. */
export async function GET() {
  const db = getDb();
  let database: "ok" | "down" | "not_configured" = "not_configured";
  if (db) {
    try {
      await db.execute(sql`select 1`);
      database = "ok";
    } catch {
      database = "down";
    }
  }
  const ok = database !== "down";
  return Response.json({ status: ok ? "ok" : "degraded", database, time: new Date().toISOString() }, { status: ok ? 200 : 503 });
}
