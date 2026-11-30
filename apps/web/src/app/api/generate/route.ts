import { generateText } from "ai";
import { z } from "zod";
import { getLanguageModel } from "@/lib/ai/provider";
import { getViewer } from "@/lib/auth/session";
import { hasCredits, recordUsage } from "@/lib/billing/credits";
import { rateLimit } from "@/lib/rate-limit";

const Body = z.object({
  kind: z.enum(["blog", "social", "email", "ad", "landing"]),
  topic: z.string().trim().min(3).max(400),
  tone: z.enum(["professional", "friendly", "bold", "playful"]).default("professional"),
});

const INSTRUCTIONS: Record<z.infer<typeof Body>["kind"], string> = {
  blog: "Write a blog post outline (H2s with 2-sentence summaries) plus a 120-word intro.",
  social: "Write 5 short social posts (LinkedIn/X), each under 280 characters, with one hashtag max.",
  email: "Write a marketing email: subject line, preview text, and a 150-word body with one clear CTA.",
  ad: "Write 3 ad variants: headline (≤30 chars) and description (≤90 chars) each.",
  landing: "Write landing page copy: hero headline, subheadline, 3 benefit blocks, and a CTA.",
};

/** Marketing Hub content generator. */
export async function POST(req: Request) {
  const viewer = await getViewer();
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Describe what to write (at least a few words)." }, { status: 400 });
  if (!rateLimit(`gen:${viewer.workspace.id}`, 20, 60_000).ok) return Response.json({ error: "Slow down a little." }, { status: 429 });
  if (!(await hasCredits(viewer.workspace.id, viewer.demo))) return Response.json({ error: "Out of credits." }, { status: 402 });

  const resolved = getLanguageModel(process.env.AXION_MODEL_GEMINI ?? "gemini-3.5-flash");
  if (!resolved) return Response.json({ error: "No AI provider configured yet." }, { status: 503 });

  const { text, usage } = await generateText({
    model: resolved.model,
    system: `You are a senior marketer for ${viewer.workspace.name}. Write in a ${parsed.data.tone} tone. Use Markdown. No preamble.`,
    prompt: `${INSTRUCTIONS[parsed.data.kind]}\n\nTopic: ${parsed.data.topic}`,
    maxOutputTokens: 1200,
  });
  if (!viewer.demo) {
    await recordUsage({ workspaceId: viewer.workspace.id, userId: viewer.user.id, kind: "generation", model: resolved.info, inputTokens: usage.inputTokens ?? 0, outputTokens: usage.outputTokens ?? 0 }).catch(() => {});
  }
  return Response.json({ text });
}
