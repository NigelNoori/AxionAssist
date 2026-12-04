import { Badge, PageHeader, Panel, Table, Td } from "@/components/dashboard/ui";
import { requireAdmin } from "@/lib/admin/session";
import { listClientLogins } from "@/lib/admin/accounts";
import { AccountActions } from "@/components/admin/AccountActions";
import { CLIENTS } from "@/lib/demo-data";

export const metadata = { title: "Clients" };

export default async function ClientsPage() {
  const admin = await requireAdmin({ path: "/admin/clients" });
  const owner = admin.role === "master_admin";
  const logins =
    (await listClientLogins()) ??
    [
      { id: "demo-reviewer", name: "Client review", email: "reviewer@oculonstudio.com", username: "reviewer", hasPassword: "yes", mustChange: false, business: "Bow River Plumbing & Heating" },
      ...CLIENTS.map((c) => ({ id: `demo-${c.id}`, name: c.owner, email: `${c.owner.split(" ").pop()!.toLowerCase()}@example.ca`, username: null, hasPassword: c.id === "c2" ? "yes" : null, mustChange: false, business: c.business })),
    ];
  return (
    <>
      <PageHeader title="Clients" description="All client businesses, their plans and monthly revenue." />
      <Panel padded={false}>
        <Table head={["Business", "Industry", "Owner", "Phone", "Plan", "MRR", "Status", "Client since"]}>
          {CLIENTS.map((c) => (
            <tr key={c.id}>
              <Td className="font-medium">{c.business}</Td>
              <Td>{c.industry}</Td>
              <Td>{c.owner}</Td>
              <Td><a href={`tel:${c.phone.replace(/[^\d+]/g, "")}`} className="text-[#007A70] dark:text-[#00E5D1]">{c.phone}</a></Td>
              <Td>{c.plan}</Td>
              <Td className="tabular-nums font-medium">${c.mrr}</Td>
              <Td><Badge tone={c.status === "onboarding" ? "building" : c.status === "trial" ? "scheduled" : c.status}>{c.status}</Badge></Td>
              <Td className="text-slate-500 dark:text-zinc-400">{c.since}</Td>
            </tr>
          ))}
        </Table>
      </Panel>
      <Panel title="Client logins" className="mt-6" padded={false}>
        <Table head={["Person", "Business", "Sign-in email", "Password", ...(owner ? ["Account"] : [])]}>
          {logins.map((u) => (
            <tr key={u.id}>
              <Td className="font-medium">{u.name ?? "—"}{u.username && <span className="block text-xs font-normal text-slate-500">username: {u.username}</span>}</Td>
              <Td>{u.business ?? "—"}</Td>
              <Td>{u.email}</Td>
              <Td>{u.mustChange ? <Badge tone="scheduled">temporary</Badge> : u.hasPassword ? <Badge tone="active">set</Badge> : <span className="text-xs text-slate-500">Google / email link only</span>}</Td>
              {owner && <Td><AccountActions userId={u.id} name={u.name ?? u.email} email={u.email} /></Td>}
            </tr>
          ))}
        </Table>
        <p className="px-5 py-3 text-xs text-slate-500 dark:text-zinc-400 border-t border-[#D5E1E3] dark:border-[#22222C]">
          {owner ? "Reset password gives a temporary password (shown once); the client must choose their own at next sign-in. Changing an email signs them out." : "Only Ni Admin can reset client passwords or change sign-in emails."}
        </p>
      </Panel>
    </>
  );
}
