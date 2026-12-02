import { Badge, PageHeader, Panel, Table, Td } from "@/components/dashboard/ui";
import { BOOKINGS, LEADS } from "@/lib/demo-data";

export const metadata = { title: "Leads & bookings" };

export default function LeadsPage() {
  return (
    <>
      <PageHeader title="Leads & bookings" description="New customers your website and assistants captured, and the appointments they booked." />
      <Panel title="Upcoming bookings" padded={false}>
        <Table head={["Customer", "Service", "When", "Area", "Booked via", "Status"]}>
          {BOOKINGS.map((b) => (
            <tr key={b.id}>
              <Td className="font-medium">{b.customer}</Td>
              <Td>{b.service}</Td>
              <Td>{b.when}</Td>
              <Td>{b.area}</Td>
              <Td className="text-slate-500 dark:text-zinc-400">{b.source}</Td>
              <Td><Badge tone={b.status === "confirmed" ? "active" : "scheduled"}>{b.status}</Badge></Td>
            </tr>
          ))}
        </Table>
      </Panel>
      <Panel title="Leads" className="mt-6" padded={false}>
        <Table head={["Name", "Contact", "Looking for", "Source", "Date", "Status"]}>
          {LEADS.map((l) => (
            <tr key={l.id}>
              <Td className="font-medium">{l.name}</Td>
              <Td><a href={l.contact.includes("@") ? `mailto:${l.contact}` : `tel:${l.contact.replace(/[^\d+]/g, "")}`} className="text-[#008A7E] dark:text-[#00E5D1]">{l.contact}</a></Td>
              <Td>{l.need}</Td>
              <Td className="text-slate-500 dark:text-zinc-400">{l.source}</Td>
              <Td className="text-slate-500 dark:text-zinc-400">{l.date}</Td>
              <Td><Badge tone={l.status === "won" ? "active" : l.status === "quoted" ? "scheduled" : l.status}>{l.status}</Badge></Td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}
