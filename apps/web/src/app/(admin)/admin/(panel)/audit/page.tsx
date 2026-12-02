import { PageHeader, Panel, Table, Td } from "@/components/dashboard/ui";
import { requireMasterAdmin } from "@/lib/admin/session";
import { AUDIT_LOG } from "@/lib/demo-data";

export const metadata = { title: "Audit log" };

export default async function AuditPage() {
  await requireMasterAdmin("/admin/audit");
  return (
    <>
      <PageHeader title="Audit log" description="Master admin only. Sign-ins and changes made in the admin panel." />
      <Panel padded={false}>
        <Table head={["When", "Who", "Action", "Target"]}>
          {AUDIT_LOG.map((e, i) => (
            <tr key={i}><Td className="text-slate-500 dark:text-zinc-400">{e.when}</Td><Td className="font-medium">{e.who}</Td><Td>{e.action}</Td><Td>{e.target || "—"}</Td></tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}
