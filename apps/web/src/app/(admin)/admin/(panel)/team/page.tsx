import { Check, X } from "lucide-react";
import { PageHeader, Panel, Table, Td, Badge } from "@/components/dashboard/ui";
import Link from "next/link";
import { listAdmins } from "@/lib/admin/accounts";
import { AccountActions } from "@/components/admin/AccountActions";
import { ADMIN_ROLE_LABEL, adminLabel, type AdminRole } from "@/lib/admin/roles";
import { requireMasterAdmin } from "@/lib/admin/session";

export const metadata = { title: "Team & access" };

const ACCESS: [string, boolean, boolean][] = [
  ["Overview, client requests & meetings", true, true],
  ["Builds & progress board", true, true],
  ["AI agents: builder, tests & live logs", true, true],
  ["Sales leads & marketing", true, true],
  ["Clients list & revenue", true, true],
  ["Billing & revenue, settings", true, true],
  ["Team & access, audit log", true, false],
];

export default async function TeamPage() {
  const me = await requireMasterAdmin("/admin/team");
  const admins = await listAdmins();
  return (
    <>
      <PageHeader title="Team & access" description="Who can sign in to the admin panel and what each person can see." />
      <Panel title="Admin accounts" padded={false}>
        <Table head={["Name", "Email", "Role", "Account"]}>
          {admins.map((a) => (
            <tr key={a.email}>
              <Td className="font-medium">{adminLabel(a.name ?? a.email)} <span className="text-slate-500 font-normal">({a.name})</span></Td>
              <Td>{a.email}</Td>
              <Td><Badge tone={a.role === "master_admin" ? "active" : "scheduled"}>{ADMIN_ROLE_LABEL[a.role as AdminRole] ?? a.role}</Badge></Td>
              <Td>
                {a.id === me.sub ? (
                  <Link href="/admin/profile" className="text-xs font-medium text-[#008A7E] dark:text-[#00E5D1]">Your profile →</Link>
                ) : (
                  <AccountActions userId={a.id} name={adminLabel(a.name ?? a.email)} email={a.email} />
                )}
              </Td>
            </tr>
          ))}
        </Table>
        <p className="px-5 py-3 text-xs text-slate-500 dark:text-zinc-400 border-t border-[#D5E1E3] dark:border-[#22222C]">
          Reset Om Admin’s password or change sign-in emails with the buttons above (needs the database). Passwords are stored only as scrypt hashes.
        </p>
      </Panel>
      <Panel title="What each role can access" className="mt-6" padded={false}>
        <Table head={["Area", "Ni Admin", "Om Admin"]}>
          {ACCESS.map(([area, m, a]) => (
            <tr key={area}>
              <Td>{area}</Td>
              <Td>{m ? <Check className="w-4 h-4 text-[#008A7E] dark:text-[#00E5D1]" aria-label="Yes" /> : <X className="w-4 h-4 text-slate-400" aria-label="No" />}</Td>
              <Td>{a ? <Check className="w-4 h-4 text-[#008A7E] dark:text-[#00E5D1]" aria-label="Yes" /> : <X className="w-4 h-4 text-slate-400" aria-label="No" />}</Td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}
