import "server-only";
import { eq, sql } from "drizzle-orm";
import { creditLedger, getDb, usageEvents, workspaces } from "@axion/db";
import { costUsd, creditsFor, type ModelInfo } from "@/lib/ai/models";

export async function hasCredits(workspaceId: string, demo: boolean) {
  if (demo) return true;
  const db = getDb();
  if (!db) return true;
  const [ws] = await db.select({ balance: workspaces.creditBalance }).from(workspaces).where(eq(workspaces.id, workspaceId));
  return (ws?.balance ?? 0) > 0;
}

/** Records a usage event and debits credits atomically. */
export async function recordUsage(opts: {
  workspaceId: string;
  userId: string;
  kind: "chat" | "agent_run" | "embedding" | "generation";
  model: ModelInfo;
  inputTokens: number;
  outputTokens: number;
}) {
  const db = getDb();
  if (!db) return;
  const usd = costUsd(opts.model, opts.inputTokens, opts.outputTokens);
  const credits = creditsFor(usd);
  await db.transaction(async (tx) => {
    const [ev] = await tx
      .insert(usageEvents)
      .values({
        workspaceId: opts.workspaceId,
        userId: opts.userId,
        kind: opts.kind,
        model: opts.model.id,
        inputTokens: opts.inputTokens,
        outputTokens: opts.outputTokens,
        costUsd: usd.toFixed(6),
        credits,
      })
      .returning({ id: usageEvents.id });
    await tx.insert(creditLedger).values({ workspaceId: opts.workspaceId, delta: -credits, reason: "ai_usage", referenceId: ev.id });
    await tx
      .update(workspaces)
      .set({ creditBalance: sql`${workspaces.creditBalance} - ${credits}` })
      .where(eq(workspaces.id, opts.workspaceId));
  });
}
