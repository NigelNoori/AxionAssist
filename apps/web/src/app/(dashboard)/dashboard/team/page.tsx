import { UserPlus } from "lucide-react";
import { Badge, PageHeader, Panel, Table, Td } from "@/components/dashboard/ui";
import { inviteMember } from "@/lib/actions/team";
import { TEAM_MEMBERS } from "@/lib/demo-data";

export const metadata = { title: "Team" };

export default function TeamPage() {
  return (
    <>
      <PageHeader title="Team" description="Invite teammates and manage roles. Owners and admins can manage billing and members." />
      <Panel title="Invite a teammate">
        <form action={async (fd) => { "use server"; await inviteMember(fd); }} className="flex flex-wrap gap-2">
          <label htmlFor="invite-email" className="sr-only">Email</label>
          <input id="invite-email" name="email" type="email" required placeholder="teammate@company.com" className="flex-1 min-w-[240px] rounded-xl border border-[#D5E1E3] dark:border-[#22222C] bg-transparent px-3.5 py-2 text-sm outline-none focus:border-[#00E5D1]" />
          <label htmlFor="invite-role" className="sr-only">Role</label>
          <select id="invite-role" name="role" className="rounded-xl border border-[#D5E1E3] dark:border-[#22222C] bg-transparent px-3 py-2 text-sm">
            <option value="member">Member</option>
            <option value="admin">Admin</option>
          </select>
          <button className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#00E5D1] text-[#070709] text-sm font-semibold cursor-pointer"><UserPlus className="w-4 h-4" /> Send invite</button>
        </form>
      </Panel>
      <Panel title="Members" className="mt-6" padded={false}>
        <Table head={["Name", "Email", "Role", "Joined", ""]}>
          {TEAM_MEMBERS.map((m) => (
            <tr key={m.id}>
              <Td className="font-medium">{m.name}</Td>
              <Td className="text-slate-500">{m.email}</Td>
              <Td><Badge tone={m.role === "owner" ? "active" : m.role === "admin" ? "running" : "draft"}>{m.role}</Badge></Td>
              <Td className="text-slate-500">{m.joined}</Td>
              <Td>{m.role !== "owner" && <button className="text-xs text-red-600 dark:text-red-400">Remove</button>}</Td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}
