import { eq } from "drizzle-orm";
import { z } from "zod";
import { agentRuns, agents, getDb } from "@axion/db";
import { getAdmin } from "@/lib/admin/session";

const Body = z.object({ input: z.record(z.string(), z.unknown()).optional().default({}) });

/**
 * Admin-only. Start an agent run (test run from the builder): create the run row, then hand it to the Python
 * agents service (apps/agents) which executes it and streams logs via Redis.
 */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const admin = await getAdmin();
  if (!admin) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const body = Body.safeParse(await req.json().catch(() => ({})));
  if (!body.success) return Response.json({ error: "Invalid input." }, { status: 400 });
  const db = getDb();
  if (!db) return Response.json({ runId: `run_demo_${Date.now().toString(36)}`, status: "queued", demo: true });
  const [agent] = await db
    .select()
    .from(agents)
    .where(eq(agents.id, id))
    .limit(1);
  if (!agent) return Response.json({ error: "Agent not found." }, { status: 404 });

  const [run] = await db
    .insert(agentRuns)
    .values({ agentId: agent.id, agentVersionId: agent.currentVersionId, workspaceId: agent.workspaceId, triggeredById: admin.sub.startsWith("env:") ? null : admin.sub, trigger: "manual", input: body.data.input })
    .returning({ id: agentRuns.id });

  const res = await fetch(`${process.env.AGENTS_SERVICE_URL ?? "http://agents:8000"}/runs`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.AGENTS_SERVICE_TOKEN ?? ""}` },
    body: JSON.stringify({ run_id: run.id, agent_id: agent.id, workspace_id: agent.workspaceId, input: body.data.input }),
  }).catch(() => null);

  if (!res?.ok) {
    await db.update(agentRuns).set({ status: "failed", error: "Agents service unavailable" }).where(eq(agentRuns.id, run.id));
    return Response.json({ error: "Agents service unavailable." }, { status: 503 });
  }
  return Response.json({ runId: run.id, status: "queued" }, { status: 202 });
}
