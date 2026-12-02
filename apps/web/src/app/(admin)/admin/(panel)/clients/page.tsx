import { Badge, PageHeader, Panel, Table, Td } from "@/components/dashboard/ui";
import { requireAdmin } from "@/lib/admin/session";
import { CLIENTS } from "@/lib/demo-data";

export const metadata = { title: "Clients" };

export default async function ClientsPage() {
  const admin = await requireAdmin({ path: "/admin/clients" });
  const master = admin.role === "master_admin";
  return (
    <>
      <PageHeader title="Clients" description={master ? "All client businesses, their plans and monthly revenue." : "All client businesses and what they have with us."} />
      <Panel padded={false}>
        <Table head={["Business", "Industry", "Owner", "Phone", "Plan", ...(master ? ["MRR"] : []), "Status", "Client since"]}>
          {CLIENTS.map((c) => (
            <tr key={c.id}>
              <Td className="font-medium">{c.business}</Td>
              <Td>{c.industry}</Td>
              <Td>{c.owner}</Td>
              <Td><a href={`tel:${c.phone.replace(/[^\d+]/g, "")}`} className="text-[#008A7E] dark:text-[#00E5D1]">{c.phone}</a></Td>
              <Td>{c.plan}</Td>
              {master && <Td className="tabular-nums font-medium">${c.mrr}</Td>}
              <Td><Badge tone={c.status === "onboarding" ? "building" : c.status === "trial" ? "scheduled" : c.status}>{c.status}</Badge></Td>
              <Td className="text-slate-500 dark:text-zinc-400">{c.since}</Td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}
