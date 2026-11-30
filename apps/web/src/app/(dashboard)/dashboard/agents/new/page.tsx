import { AgentBuilder } from "@/components/dashboard/AgentBuilder";
import { PageHeader } from "@/components/dashboard/ui";

export const metadata = { title: "New agent" };

export default function NewAgentPage() {
  return (
    <>
      <PageHeader title="New agent" description="Add steps from the left, connect them, then test and publish." />
      <AgentBuilder
        name="Untitled agent"
        initial={{
          nodes: [
            { id: "t", type: "axion", position: { x: 0, y: 80 }, data: { kind: "trigger", label: "Webhook", detail: "POST /hooks/new" } },
            { id: "m", type: "axion", position: { x: 300, y: 80 }, data: { kind: "model", label: "Think", detail: "Claude Sonnet" } },
          ],
          edges: [{ id: "e", source: "t", target: "m" }],
        }}
      />
    </>
  );
}
