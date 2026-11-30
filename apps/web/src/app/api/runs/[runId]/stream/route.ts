import { getViewer } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

/**
 * Proxies the agents service's Server-Sent Events stream for a run to the
 * browser, after checking the viewer can see the workspace.
 */
export async function GET(_req: Request, { params }: { params: Promise<{ runId: string }> }) {
  const { runId } = await params;
  const viewer = await getViewer();
  const upstream = await fetch(
    `${process.env.AGENTS_SERVICE_URL ?? "http://agents:8000"}/runs/${encodeURIComponent(runId)}/events?workspace_id=${viewer.workspace.id}`,
    { headers: { Authorization: `Bearer ${process.env.AGENTS_SERVICE_TOKEN ?? ""}` } },
  ).catch(() => null);
  if (!upstream?.ok || !upstream.body) return new Response("Stream unavailable", { status: 503 });
  return new Response(upstream.body, {
    headers: { "Content-Type": "text/event-stream", "Cache-Control": "no-cache, no-transform", Connection: "keep-alive" },
  });
}
