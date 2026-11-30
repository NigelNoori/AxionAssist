import { Badge, PageHeader, Panel, Table, Td } from "@/components/dashboard/ui";
import { TICKETS } from "@/lib/demo-data";

export const metadata = { title: "Support tickets" };

export default function AdminTickets() {
  return (
    <>
      <PageHeader title="Support tickets" description="All workspaces. Reply by email or from here." />
      <Panel padded={false}>
        <Table head={["Ticket", "Workspace", "Subject", "Status", "Updated"]}>
          {TICKETS.map((t) => (
            <tr key={t.id}><Td className="font-mono text-xs">{t.id}</Td><Td>Axion Studio</Td><Td>{t.subject}</Td><Td><Badge>{t.status}</Badge></Td><Td className="text-slate-500">{t.updated}</Td></tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}
