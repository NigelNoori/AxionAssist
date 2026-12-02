import { Check } from "lucide-react";
import { Badge, Button, PageHeader, Panel, Table, Td } from "@/components/dashboard/ui";
import { BillingButton } from "@/components/dashboard/BillingActions";
import { INVOICES, PLAN } from "@/lib/demo-data";

export const metadata = { title: "Billing" };

export default function BillingPage() {
  return (
    <>
      <PageHeader title="Billing" description="Your monthly plan, add-ons and invoices. Prices in CAD; GST added." />
      <div className="grid lg:grid-cols-[1.3fr_1fr] gap-6">
        <Panel title="Your plan">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="font-heading text-2xl font-semibold">{PLAN.name}</div>
              <div className="text-sm text-slate-500 dark:text-zinc-400">Next invoice {PLAN.nextInvoice}</div>
            </div>
            <div className="text-right"><span className="font-heading text-3xl font-semibold">{PLAN.monthly}</span><span className="text-sm text-slate-500">/mo</span></div>
          </div>
          <ul className="mt-5 grid sm:grid-cols-2 gap-2 text-sm">
            {PLAN.includes.map((i) => <li key={i} className="flex gap-2"><Check className="w-4 h-4 mt-0.5 text-[#008A7E] dark:text-[#00E5D1]" /> {i}</li>)}
          </ul>
          {PLAN.addOns.length > 0 && (
            <div className="mt-5 pt-4 border-t border-[#D5E1E3] dark:border-[#22222C]">
              <div className="text-xs font-medium text-slate-500 dark:text-zinc-400 mb-2">Add-ons</div>
              {PLAN.addOns.map((a) => <div key={a.name} className="flex justify-between text-sm"><span>{a.name}</span><span className="font-medium">{a.price}</span></div>)}
            </div>
          )}
          <div className="mt-6 flex flex-wrap gap-2">
            <Button href="/dashboard/requests">Change plan or add-ons</Button>
            <BillingButton endpoint="/api/stripe/portal">Update payment method</BillingButton>
          </div>
        </Panel>
        <Panel title="Good to know">
          <ul className="space-y-3 text-sm text-slate-600 dark:text-zinc-400">
            <li>No long contracts — monthly plans can be cancelled with 30 days’ notice.</li>
            <li>Your website is yours. If you leave, we hand over the files and domain.</li>
            <li>Phone & AI usage is included up to fair-use limits. We’ll always ask before any extra charge.</li>
          </ul>
        </Panel>
      </div>
      <Panel title="Invoices" className="mt-6" padded={false}>
        <Table head={["Invoice", "Date", "Amount", "Status", ""]}>
          {INVOICES.map((inv) => (
            <tr key={inv.id}>
              <Td className="font-mono text-xs">{inv.id}</Td>
              <Td>{inv.date}{inv.note && <span className="block text-xs text-slate-500 dark:text-zinc-400">{inv.note}</span>}</Td>
              <Td className="font-medium tabular-nums">{inv.amount}</Td>
              <Td><Badge>{inv.status}</Badge></Td>
              <Td><span className="text-xs text-[#008A7E] dark:text-[#00E5D1]">PDF</span></Td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}
