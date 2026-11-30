import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { agentRuns, agents, getDb } from "@axion/db";
import { getViewer } from "@/lib/auth/session";
import { hasCredits } from "@/lib/billing/credits";

const Body = z.object({ input: z.record(z.string(), z.unknown()).optional().default({}) });

/**
 * Start an agent run: create the run row, then hand it to the Python
 * agents service (apps/agents) which executes it and streams logs via Redis.
 */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const viewer = await getViewer();
  const body = Body.safeParse(await req.json().catch(() => ({})));
  if (!body.success) return Response.json({ error: "Invalid input." }, { status: 400 });
  if (viewer.demo) return Response.json({ runId: `run_demo_${Date.now().toString(36)}`, status: "queued", demo: true });
  if (!(await hasCredits(viewer.workspace.id, false))) return Response.json({ error: "Out of credits." }, { status: 402 });

  const db = getDb()!;
  const [agent] = await db
    .select()
    .from(agents)
    .where(and(eq(agents.id, id), eq(agents.workspaceId, viewer.workspace.id)))
    .limit(1);
  if (!agent) return Response.json({ error: "Agent not found." }, { status: 404 });

  const [run] = await db
    .insert(agentRuns)
    .values({ agentId: agent.id, agentVersionId: agent.currentVersionId, workspaceId: viewer.workspace.id, triggeredById: viewer.user.id, trigger: "manual", input: body.data.input })
    .returning({ id: agentRuns.id });

  const res = await fetch(`${process.env.AGENTS_SERVICE_URL ?? "http://agents:8000"}/runs`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.AGENTS_SERVICE_TOKEN ?? ""}` },
    body: JSON.stringify({ run_id: run.id, agent_id: agent.id, workspace_id: viewer.workspace.id, input: body.data.input }),
  }).catch(() => null);

  if (!res?.ok) {
    await db.update(agentRuns).set({ status: "failed", error: "Agents service unavailable" }).where(eq(agentRuns.id, run.id));
    return Response.json({ error: "Agents service unavailable." }, { status: 503 });
  }
  return Response.json({ runId: run.id, status: "queued" }, { status: 202 });
}
