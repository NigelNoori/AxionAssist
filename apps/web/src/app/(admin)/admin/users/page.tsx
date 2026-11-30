import { Badge, PageHeader, Panel, Table, Td } from "@/components/dashboard/ui";
import { ADMIN_USERS } from "@/lib/demo-data";

export const metadata = { title: "Users" };

export default function AdminUsers() {
  return (
    <>
      <PageHeader title="Users" description="Search, suspend or impersonate (every impersonation is written to the audit log)." />
      <input placeholder="Search by name or email…" aria-label="Search users" className="mb-4 w-full max-w-md rounded-xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] px-3.5 py-2 text-sm outline-none focus:border-[#00E5D1]" />
      <Panel padded={false}>
        <Table head={["Name", "Email", "Plan", "Workspaces", "Status", "Joined", "Actions"]}>
          {ADMIN_USERS.map((u) => (
            <tr key={u.id}>
              <Td className="font-medium">{u.name}</Td><Td className="text-slate-500">{u.email}</Td>
              <Td className="capitalize">{u.plan}</Td><Td className="tabular-nums">{u.workspaces}</Td>
              <Td><Badge>{u.status}</Badge></Td><Td className="text-slate-500">{u.joined}</Td>
              <Td className="space-x-3 text-xs"><button className="text-[#008A7E] dark:text-[#00E5D1]">Impersonate</button><button className="text-red-600 dark:text-red-400">{u.status === "suspended" ? "Restore" : "Suspend"}</button></Td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}
