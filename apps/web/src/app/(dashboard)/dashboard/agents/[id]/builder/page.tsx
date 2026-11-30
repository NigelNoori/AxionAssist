import { notFound } from "next/navigation";
import type { Edge, Node } from "@xyflow/react";
import { AgentBuilder } from "@/components/dashboard/AgentBuilder";
import { PageHeader, Button } from "@/components/dashboard/ui";
import { AGENTS, AGENT_GRAPH } from "@/lib/demo-data";

export const metadata = { title: "Agent builder" };

export default async function AgentBuilderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const agent = AGENTS.find((a) => a.id === id);
  if (!agent) notFound();
  return (
    <>
      <PageHeader title={`${agent.name} · Builder`} actions={<Button href={`/dashboard/agents/${agent.id}`}>Back to runs</Button>} />
      <AgentBuilder
        name={agent.name}
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        initial={AGENT_GRAPH as unknown as { nodes: Node<any, "axion">[]; edges: Edge[] }}
      />
    </>
  );
}
