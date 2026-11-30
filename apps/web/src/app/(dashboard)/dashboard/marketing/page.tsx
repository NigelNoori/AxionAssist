import { Plus } from "lucide-react";
import { Badge, Button, PageHeader, Panel, StatCard, Table, Td } from "@/components/dashboard/ui";
import { ContentGenerator } from "@/components/dashboard/ContentGenerator";
import { CAMPAIGNS } from "@/lib/demo-data";

export const metadata = { title: "Marketing Hub" };

export default function MarketingPage() {
  return (
    <>
      <PageHeader title="Marketing Hub" description="Plan campaigns, generate content with AI and track what converts." actions={<Button variant="primary"><Plus className="w-4 h-4" /> New campaign</Button>} />
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Reach (30d)" value="23,110" delta="+31%" />
        <StatCard label="Avg. CTR" value="4.9%" delta="+0.8 pts" />
        <StatCard label="Conversions" value="176" delta="+22%" />
        <StatCard label="Content generated" value="148" delta="pieces" />
      </div>
      <Panel title="Campaigns" className="mt-6" padded={false}>
        <Table head={["Campaign", "Status", "Channels", "Reach", "CTR", "Conversions"]}>
          {CAMPAIGNS.map((c) => (
            <tr key={c.id}>
              <Td className="font-medium">{c.name}</Td>
              <Td><Badge>{c.status}</Badge></Td>
              <Td>{c.channels.join(", ")}</Td>
              <Td className="tabular-nums">{c.reach.toLocaleString("en-CA")}</Td>
              <Td className="tabular-nums">{c.ctr ? `${c.ctr}%` : "—"}</Td>
              <Td className="tabular-nums">{c.conversions || "—"}</Td>
            </tr>
          ))}
        </Table>
      </Panel>
      <Panel title="AI content generator" className="mt-6">
        <ContentGenerator />
      </Panel>
    </>
  );
}
