import { PageHeader, Panel, StatCard } from "@/components/dashboard/ui";
import { SimpleBars, TrendArea } from "@/components/dashboard/charts";
import { AGENTS, USAGE_SERIES } from "@/lib/demo-data";

export const metadata = { title: "Analytics" };

export default function AnalyticsPage() {
  const agentRuns = AGENTS.filter((a) => a.runs > 0).map((a) => ({ name: a.name, runs: a.runs }));
  return (
    <>
      <PageHeader title="Analytics" description="Traffic, conversions, AI usage and agent performance — last 30 days." />
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Visitors" value="71,940" delta="+14%" />
        <StatCard label="Conversions" value="2,106" delta="+19%" />
        <StatCard label="Conversion rate" value="2.93%" delta="+0.12 pts" />
        <StatCard label="AI credits used" value="38,420" delta="77% of plan" up={false} />
      </div>
      <div className="mt-6 grid xl:grid-cols-2 gap-6">
        <Panel title="Visitors per day"><TrendArea data={USAGE_SERIES} x="date" y="visitors" unit="visitors" /></Panel>
        <Panel title="Conversions per day"><SimpleBars data={USAGE_SERIES} x="date" y="conversions" unit="conversions" /></Panel>
        <Panel title="Agent runs per day"><TrendArea data={USAGE_SERIES} x="date" y="runs" unit="runs" /></Panel>
        <Panel title="Runs by agent (30d)"><SimpleBars data={agentRuns} x="name" y="runs" unit="runs" horizontal /></Panel>
      </div>
    </>
  );
}
