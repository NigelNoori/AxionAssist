import { convertToModelMessages, createUIMessageStreamResponse, streamText, toUIMessageStream, type UIMessage } from "ai";
import { z } from "zod";
import { getLanguageModel } from "@/lib/ai/provider";
import { DASHBOARD_ASSISTANT_SYSTEM } from "@/lib/ai/prompts";
import { getViewer } from "@/lib/auth/session";
import { hasCredits, recordUsage } from "@/lib/billing/credits";
import { rateLimit } from "@/lib/rate-limit";

export const maxDuration = 60;

const Body = z.object({
  messages: z.array(z.any()).min(1).max(200),
  model: z.string().max(80).optional(),
});

/** Dashboard AI chat — streaming, multi-model, credit-metered. */
export async function POST(req: Request) {
  const viewer = await getViewer();
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Invalid request." }, { status: 400 });

  if (!rateLimit(`chat:${viewer.workspace.id}`, 60, 60_000).ok) {
    return Response.json({ error: "Rate limit reached — wait a minute." }, { status: 429 });
  }
  if (!(await hasCredits(viewer.workspace.id, viewer.demo))) {
    return Response.json({ error: "You're out of AI credits. Top up under Billing." }, { status: 402 });
  }

  const resolved = getLanguageModel(parsed.data.model);
  if (!resolved) {
    return Response.json(
      { error: "No AI provider configured. Add ANTHROPIC_API_KEY, GOOGLE_GENERATIVE_AI_API_KEY or OPENAI_API_KEY to .env." },
      { status: 503 },
    );
  }

  const messages = parsed.data.messages as UIMessage[];
  const result = streamText({
    model: resolved.model,
    system: DASHBOARD_ASSISTANT_SYSTEM,
    messages: await convertToModelMessages(messages),
    onEnd: async (event) => {
      const usage = event.totalUsage;
      if (!viewer.demo) {
        await recordUsage({
          workspaceId: viewer.workspace.id,
          userId: viewer.user.id,
          kind: "chat",
          model: resolved.info,
          inputTokens: usage?.inputTokens ?? 0,
          outputTokens: usage?.outputTokens ?? 0,
        }).catch((err) => console.error("[chat] usage", err));
      }
    },
  });

  return createUIMessageStreamResponse({ stream: toUIMessageStream({ stream: result.stream }) });
}
