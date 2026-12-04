import { Badge, PageHeader, Panel, Table, Td } from "@/components/dashboard/ui";
import { ContentGenerator } from "@/components/dashboard/ContentGenerator";
import { requireAdmin } from "@/lib/admin/session";
import { CAMPAIGNS } from "@/lib/demo-data";

export const metadata = { title: "Marketing" };

export default async function MarketingPage() {
  await requireAdmin({ path: "/admin/marketing" });
  return (
    <>
      <PageHeader title="Marketing" description="Campaigns we run for clients and for Oculon Studio, plus an AI writer for posts, emails and ads." />
      <Panel title="Campaigns" padded={false}>
        <Table head={["Campaign", "For", "Channels", "Status", "Reach", "Results"]}>
          {CAMPAIGNS.map((c) => (
            <tr key={c.id}>
              <Td className="font-medium">{c.name}</Td>
              <Td>{c.client}</Td>
              <Td className="text-slate-500 dark:text-zinc-400">{c.channels.join(", ")}</Td>
              <Td><Badge>{c.status}</Badge></Td>
              <Td className="tabular-nums">{c.reach ? c.reach.toLocaleString("en-CA") : "—"}</Td>
              <Td>{c.results}</Td>
            </tr>
          ))}
        </Table>
      </Panel>
      <Panel title="AI content writer" className="mt-6">
        <ContentGenerator />
      </Panel>
    </>
  );
}
