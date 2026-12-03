import { Badge, PageHeader, Panel, Table, Td } from "@/components/dashboard/ui";
import { requireAdmin } from "@/lib/admin/session";
import { CLIENTS } from "@/lib/demo-data";

export const metadata = { title: "Clients" };

export default async function ClientsPage() {
  await requireAdmin({ path: "/admin/clients" });
  return (
    <>
      <PageHeader title="Clients" description="All client businesses, their plans and monthly revenue." />
      <Panel padded={false}>
        <Table head={["Business", "Industry", "Owner", "Phone", "Plan", "MRR", "Status", "Client since"]}>
          {CLIENTS.map((c) => (
            <tr key={c.id}>
              <Td className="font-medium">{c.business}</Td>
              <Td>{c.industry}</Td>
              <Td>{c.owner}</Td>
              <Td><a href={`tel:${c.phone.replace(/[^\d+]/g, "")}`} className="text-[#008A7E] dark:text-[#00E5D1]">{c.phone}</a></Td>
              <Td>{c.plan}</Td>
              <Td className="tabular-nums font-medium">${c.mrr}</Td>
              <Td><Badge tone={c.status === "onboarding" ? "building" : c.status === "trial" ? "scheduled" : c.status}>{c.status}</Badge></Td>
              <Td className="text-slate-500 dark:text-zinc-400">{c.since}</Td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}
