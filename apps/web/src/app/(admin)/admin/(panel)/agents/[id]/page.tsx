import { notFound } from "next/navigation";
import { Button, PageHeader, Panel } from "@/components/dashboard/ui";
import { AgentBuilder } from "@/components/dashboard/AgentBuilder";
import { RunLogViewer } from "@/components/dashboard/RunLogViewer";
import { requireAdmin } from "@/lib/admin/session";
import { AGENT_GRAPH, CLIENT_AGENTS, RUN_LOGS, SOCIAL_AGENT_GRAPH, SOCIAL_RUN_LOGS } from "@/lib/demo-data";

export const metadata = { title: "Agent builder" };

export default async function AgentBuilderPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin({ path: "/admin/agents" });
  const { id } = await params;
  const agent = CLIENT_AGENTS.find((a) => a.id === id);
  if (!agent) notFound();
  const social = agent.type === "social";
  return (
    <>
      <PageHeader title={`${agent.client} · ${agent.name}`} description="Drag steps onto the canvas, connect them, test, then publish." actions={<Button href="/admin/agents">All agents</Button>} />
      <AgentBuilder initial={(social ? SOCIAL_AGENT_GRAPH : AGENT_GRAPH) as never} name={`${agent.client} — ${agent.name}`} />
      <Panel title="Latest conversation log" className="mt-6">
        <RunLogViewer runId="run_demo" demoLogs={(social ? SOCIAL_RUN_LOGS : RUN_LOGS) as never} demo />
      </Panel>
    </>
  );
}
