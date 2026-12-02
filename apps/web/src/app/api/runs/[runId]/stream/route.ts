import { eq } from "drizzle-orm";
import { agentRuns, getDb } from "@axion/db";
import { getAdmin } from "@/lib/admin/session";

export const dynamic = "force-dynamic";

/**
 * Proxies the agents service's Server-Sent Events stream for a run to the
 * browser. Admin-only.
 */
export async function GET(_req: Request, { params }: { params: Promise<{ runId: string }> }) {
  const { runId } = await params;
  if (!(await getAdmin())) return new Response("Unauthorized", { status: 401 });
  const db = getDb();
  if (!db) return new Response("Stream unavailable", { status: 503 });
  const [run] = await db.select({ workspaceId: agentRuns.workspaceId }).from(agentRuns).where(eq(agentRuns.id, runId)).limit(1);
  if (!run) return new Response("Not found", { status: 404 });
  const upstream = await fetch(
    `${process.env.AGENTS_SERVICE_URL ?? "http://agents:8000"}/runs/${encodeURIComponent(runId)}/events?workspace_id=${run.workspaceId}`,
    { headers: { Authorization: `Bearer ${process.env.AGENTS_SERVICE_TOKEN ?? ""}` } },
  ).catch(() => null);
  if (!upstream?.ok || !upstream.body) return new Response("Stream unavailable", { status: 503 });
  return new Response(upstream.body, {
    headers: { "Content-Type": "text/event-stream", "Cache-Control": "no-cache, no-transform", Connection: "keep-alive" },
  });
}
