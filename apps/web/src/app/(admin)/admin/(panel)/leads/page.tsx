import { desc } from "drizzle-orm";
import { getDb, leads } from "@axion/db";
import { Badge, Button, PageHeader, Panel, Table, Td } from "@/components/dashboard/ui";
import { requireAdmin } from "@/lib/admin/session";
import { SALES_LEADS } from "@/lib/demo-data";

export const metadata = { title: "Sales leads" };

export default async function AdminLeads() {
  await requireAdmin({ path: "/admin/leads" });
  const db = getDb();
  const rows = db
    ? (await db.select().from(leads).orderBy(desc(leads.createdAt)).limit(200)).map((l) => ({
        id: l.referenceId, name: l.name, business: l.company ?? "", contact: l.email, interest: l.service ?? "", status: l.status as string, source: l.source, date: l.createdAt.toLocaleDateString("en-CA"),
      }))
    : SALES_LEADS;
  return (
    <>
      <PageHeader
        title="Sales leads"
        description="Businesses that asked about our services — from the contact form, quote form and website chat."
        actions={<Button href="/admin/meetings" variant="primary">Book a discovery call</Button>}
      />
      <Panel padded={false}>
        <Table head={["Ref", "Name", "Business", "Interested in", "Source", "Status", "Date"]}>
          {rows.map((l) => (
            <tr key={l.id}>
              <Td className="font-mono text-xs">{l.id}</Td>
              <Td><div className="font-medium">{l.name}</div><div className="text-xs text-slate-500">{l.contact}</div></Td>
              <Td>{l.business}</Td>
              <Td>{l.interest}</Td>
              <Td className="text-slate-500 dark:text-zinc-400">{l.source}</Td>
              <Td><Badge tone={l.status === "call booked" ? "scheduled" : l.status === "proposal sent" ? "running" : l.status}>{l.status}</Badge></Td>
              <Td className="text-slate-500">{l.date}</Td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}
