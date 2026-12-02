import { PageHeader, Panel, StatCard, Table, Td, Badge } from "@/components/dashboard/ui";
import { TrendArea } from "@/components/dashboard/charts";
import { requireMasterAdmin } from "@/lib/admin/session";
import { ADMIN_STATS, CLIENTS, USAGE_SERIES } from "@/lib/demo-data";

export const metadata = { title: "Billing & revenue" };

export default async function AdminBillingPage() {
  await requireMasterAdmin("/admin/billing");
  return (
    <>
      <PageHeader title="Billing & revenue" description="Master admin only. Subscriptions, setup fees and running costs. Invoices are created in Stripe." />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">{ADMIN_STATS.map((s) => <StatCard key={s.label} {...s} />)}</div>
      <div className="mt-6 grid lg:grid-cols-2 gap-6">
        <Panel title="Revenue per day (CAD)"><TrendArea data={USAGE_SERIES} x="date" y="revenue" unit="$" /></Panel>
        <Panel title="AI & phone costs per day (CAD)"><TrendArea data={USAGE_SERIES} x="date" y="cost" unit="$" /></Panel>
      </div>
      <Panel title="Client subscriptions" className="mt-6" padded={false}>
        <Table head={["Business", "Plan", "Monthly", "Status", "Since"]}>
          {CLIENTS.map((c) => (
            <tr key={c.id}>
              <Td className="font-medium">{c.business}</Td>
              <Td>{c.plan}</Td>
              <Td className="tabular-nums">${c.mrr}/mo</Td>
              <Td><Badge tone={c.status === "trial" ? "scheduled" : c.status === "onboarding" ? "building" : c.status}>{c.status}</Badge></Td>
              <Td className="text-slate-500 dark:text-zinc-400">{c.since}</Td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}
