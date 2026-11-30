import { Badge, PageHeader, Panel, Table, Td } from "@/components/dashboard/ui";
import { AGENTS, PROJECTS } from "@/lib/demo-data";

export const metadata = { title: "Moderation" };

export default function AdminModeration() {
  return (
    <>
      <PageHeader title="Agents & projects" description="Review flagged agents and published sites across workspaces." />
      <Panel title="Agents" padded={false}>
        <Table head={["Agent", "Workspace", "Status", "Runs", "Actions"]}>
          {AGENTS.map((a) => (
            <tr key={a.id}><Td className="font-medium">{a.name}</Td><Td>Axion Studio</Td><Td><Badge>{a.status}</Badge></Td><Td className="tabular-nums">{a.runs}</Td><Td className="text-xs"><button className="text-red-600 dark:text-red-400">Pause</button></Td></tr>
          ))}
        </Table>
      </Panel>
      <Panel title="Projects" className="mt-6" padded={false}>
        <Table head={["Project", "URL", "Status", "Actions"]}>
          {PROJECTS.map((p) => (
            <tr key={p.id}><Td className="font-medium">{p.name}</Td><Td className="font-mono text-xs">{p.url}</Td><Td><Badge>{p.status}</Badge></Td><Td className="text-xs"><button className="text-red-600 dark:text-red-400">Take down</button></Td></tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}
