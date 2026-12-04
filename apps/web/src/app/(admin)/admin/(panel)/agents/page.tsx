import Link from "next/link";
import { Badge, PageHeader, Panel, Table, Td } from "@/components/dashboard/ui";
import { requireAdmin } from "@/lib/admin/session";
import { CLIENT_AGENTS } from "@/lib/demo-data";

export const metadata = { title: "AI agents" };

export default async function AgentsPage() {
  await requireAdmin({ path: "/admin/agents" });
  return (
    <>
      <PageHeader title="AI agents" description="Chat, phone, text, social media and review agents running for clients. Open one to edit its flow, test it and watch live logs." />
      <Panel padded={false}>
        <Table head={["Client", "Agent", "Type", "Status", "Handled (30d)", "Flagged", "Last activity", ""]}>
          {CLIENT_AGENTS.map((a) => (
            <tr key={a.id}>
              <Td className="font-medium">{a.client}</Td>
              <Td>{a.name}</Td>
              <Td className="capitalize">{a.type}</Td>
              <Td><Badge tone={a.status === "testing" ? "scheduled" : a.status}>{a.status}</Badge></Td>
              <Td className="tabular-nums">{a.handled30d}</Td>
              <Td>{a.attention > 0 ? <Badge tone="new">{a.attention} to review</Badge> : <span className="text-slate-400">—</span>}</Td>
              <Td className="text-slate-500 dark:text-zinc-400">{a.lastActivity}</Td>
              <Td><Link href={`/admin/agents/${a.id}`} className="text-[#007A70] dark:text-[#00E5D1] font-medium">Open builder</Link></Td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}
