import { PageHeader, Panel, StatCard } from "@/components/dashboard/ui";
import { TrendArea } from "@/components/dashboard/charts";
import { ADMIN_STATS, USAGE_SERIES } from "@/lib/demo-data";

export default function AdminOverview() {
  const revenue = USAGE_SERIES.map((d, i) => ({ date: d.date, revenue: 520 + i * 9 + (i % 7) * 14 }));
  const cost = USAGE_SERIES.map((d) => ({ date: d.date, cost: Math.round(d.credits * 0.11) }));
  return (
    <>
      <PageHeader title="Platform overview" description="Revenue, signups and AI cost across all workspaces." />
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">{ADMIN_STATS.map((s) => <StatCard key={s.label} {...s} />)}</div>
      <div className="mt-6 grid xl:grid-cols-2 gap-6">
        <Panel title="Daily revenue (CAD)"><TrendArea data={revenue} x="date" y="revenue" unit="CAD" /></Panel>
        <Panel title="Daily AI provider cost (USD)"><TrendArea data={cost} x="date" y="cost" unit="USD" /></Panel>
      </div>
    </>
  );
}
