import { Check, Zap } from "lucide-react";
import { Badge, PageHeader, Panel, Table, Td } from "@/components/dashboard/ui";
import { BillingButton } from "@/components/dashboard/BillingActions";
import { CREDIT_PACKS, PLATFORM_PLANS } from "@/data/marketing";
import { getViewer } from "@/lib/auth/session";
import { INVOICES } from "@/lib/demo-data";
import { PLAN_CREDITS } from "@/lib/stripe";

export const metadata = { title: "Billing" };

export default async function BillingPage({ searchParams }: { searchParams: Promise<{ success?: string }> }) {
  const viewer = await getViewer();
  const { success } = await searchParams;
  const plan = PLATFORM_PLANS.find((p) => p.id === viewer.workspace.plan) ?? PLATFORM_PLANS[0];
  const monthly = PLAN_CREDITS[plan.id] ?? 500;
  const used = Math.max(0, monthly - viewer.workspace.creditBalance);
  return (
    <>
      <PageHeader title="Billing" description="Plan, AI credits and invoices. Prices in CAD." actions={<BillingButton endpoint="/api/stripe/portal">Manage in Stripe</BillingButton>} />
      {success && <div role="status" className="mb-6 rounded-xl border border-[#00E5D1]/40 bg-[#00E5D1]/10 px-4 py-3 text-sm">Payment received — thank you! Credits are added within a few seconds.</div>}
      <div className="grid xl:grid-cols-3 gap-6">
        <Panel title="Current plan">
          <div className="font-heading text-3xl font-semibold">{plan.name}</div>
          <div className="mt-1 text-sm text-slate-500">${plan.monthly} CAD / month · {plan.credits}</div>
          <ul className="mt-4 space-y-1.5 text-sm">
            {plan.features.slice(0, 4).map((f) => <li key={f} className="flex gap-2"><Check className="w-4 h-4 text-[#008A7E] dark:text-[#00E5D1]" />{f}</li>)}
          </ul>
        </Panel>
        <Panel title="AI credits" className="xl:col-span-2">
          <div className="flex items-end justify-between">
            <div>
              <div className="flex items-center gap-2 font-heading text-3xl font-semibold tabular-nums"><Zap className="w-6 h-6 text-[#008A7E] dark:text-[#00E5D1]" />{viewer.workspace.creditBalance.toLocaleString("en-CA")}</div>
              <div className="text-sm text-slate-500">credits remaining · {used.toLocaleString("en-CA")} used this period</div>
            </div>
          </div>
          <div className="mt-4 h-2.5 rounded-full bg-[#E3ECEE] dark:bg-[#1A1A22] overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-r from-[#008A7E] to-[#00E5D1]" style={{ width: `${Math.min(100, (viewer.workspace.creditBalance / monthly) * 100)}%` }} />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            {CREDIT_PACKS.map((p, i) => (
              <BillingButton key={p.credits} body={{ type: "credits", pack: ["10k", "50k", "200k"][i] }}>
                +{p.credits.toLocaleString("en-CA")} · ${p.price}
              </BillingButton>
            ))}
          </div>
        </Panel>
      </div>
      <h2 className="mt-10 mb-4 font-heading text-lg font-semibold">Change plan</h2>
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {PLATFORM_PLANS.map((p) => (
          <div key={p.id} className={`rounded-2xl border p-5 bg-white dark:bg-[#0D0D12] ${p.id === plan.id ? "border-[#00E5D1]" : "border-[#D5E1E3] dark:border-[#22222C]"}`}>
            <div className="flex items-center justify-between"><span className="font-heading font-semibold">{p.name}</span>{p.id === plan.id && <Badge tone="active">Current</Badge>}</div>
            <div className="mt-2 font-heading text-2xl font-semibold tabular-nums">${p.monthly}<span className="text-sm font-normal text-slate-500">/mo</span></div>
            <div className="mt-1 text-xs text-slate-500">{p.credits}</div>
            <div className="mt-4">
              {p.id !== plan.id && p.id !== "free" && <BillingButton primary={p.featured} body={{ type: "plan", plan: p.id, interval: "month" }}>Switch to {p.name}</BillingButton>}
            </div>
          </div>
        ))}
      </div>
      <Panel title="Invoices" className="mt-8" padded={false}>
        <Table head={["Invoice", "Date", "Amount", "Status", ""]}>
          {INVOICES.map((inv) => (
            <tr key={inv.id}>
              <Td className="font-mono text-xs">{inv.id}</Td>
              <Td>{inv.date}</Td>
              <Td className="tabular-nums">{inv.amount}{inv.note && <span className="ml-2 text-xs text-slate-500">{inv.note}</span>}</Td>
              <Td><Badge>{inv.status}</Badge></Td>
              <Td><a href="#" className="text-xs text-[#008A7E] dark:text-[#00E5D1]">PDF</a></Td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}
