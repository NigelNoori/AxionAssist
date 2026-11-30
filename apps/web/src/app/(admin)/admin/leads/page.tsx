import { desc } from "drizzle-orm";
import { getDb, leads } from "@axion/db";
import { Badge, PageHeader, Panel, Table, Td } from "@/components/dashboard/ui";
import { LEADS } from "@/lib/demo-data";

export const metadata = { title: "Leads" };
export const dynamic = "force-dynamic";

export default async function AdminLeads() {
  const db = getDb();
  const rows = db
    ? (await db.select().from(leads).orderBy(desc(leads.createdAt)).limit(200)).map((l) => ({
        id: l.referenceId, name: l.name, email: l.email, company: l.company ?? "", service: l.service ?? "", budget: l.budget ?? "", status: l.status, source: l.source, date: l.createdAt.toLocaleDateString("en-CA"),
      }))
    : LEADS;
  return (
    <>
      <PageHeader title="Leads" description="From the contact form, quote modal and website AI chat." />
      <Panel padded={false}>
        <Table head={["Ref", "Name", "Company", "Service", "Budget", "Source", "Status", "Date"]}>
          {rows.map((l) => (
            <tr key={l.id}>
              <Td className="font-mono text-xs">{l.id}</Td>
              <Td><div className="font-medium">{l.name}</div><div className="text-xs text-slate-500">{l.email}</div></Td>
              <Td>{l.company}</Td><Td>{l.service}</Td><Td>{l.budget}</Td>
              <Td className="font-mono text-xs">{l.source}</Td><Td><Badge>{l.status}</Badge></Td><Td className="text-slate-500">{l.date}</Td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}
