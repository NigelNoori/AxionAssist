import Link from "next/link";
import { Badge, PageHeader, Panel, Table, Td } from "@/components/dashboard/ui";
import { TICKETS } from "@/lib/demo-data";

export const metadata = { title: "Support" };

export default function SupportPage() {
  return (
    <>
      <PageHeader title="Support" description="We reply within one business day (Pro: 4 hours)." />
      <div className="grid xl:grid-cols-2 gap-6">
        <Panel title="New ticket">
          <form className="space-y-3">
            <label className="block text-sm">Subject<input required className="mt-1 w-full rounded-xl border border-[#D5E1E3] dark:border-[#22222C] bg-transparent px-3.5 py-2 outline-none focus:border-[#00E5D1]" /></label>
            <label className="block text-sm">How can we help?<textarea required rows={5} className="mt-1 w-full rounded-xl border border-[#D5E1E3] dark:border-[#22222C] bg-transparent px-3.5 py-2 outline-none focus:border-[#00E5D1]" /></label>
            <button className="px-4 py-2 rounded-xl bg-[#00E5D1] text-[#070709] text-sm font-semibold">Submit ticket</button>
          </form>
          <p className="mt-4 text-xs text-slate-500">Tip: many answers are in the <Link href="/docs" className="underline">docs</Link>.</p>
        </Panel>
        <Panel title="Your tickets" padded={false}>
          <Table head={["Ticket", "Subject", "Status", "Updated"]}>
            {TICKETS.map((t) => (
              <tr key={t.id}><Td className="font-mono text-xs">{t.id}</Td><Td>{t.subject}</Td><Td><Badge>{t.status}</Badge></Td><Td className="text-slate-500">{t.updated}</Td></tr>
            ))}
          </Table>
        </Panel>
      </div>
    </>
  );
}
