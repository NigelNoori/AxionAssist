import { PageHeader, Panel } from "@/components/dashboard/ui";
import { getViewer } from "@/lib/auth/session";

export const metadata = { title: "Settings" };

const field = "mt-1 w-full rounded-xl border border-[#D5E1E3] dark:border-[#22222C] bg-transparent px-3.5 py-2 text-sm outline-none focus:border-[#00E5D1]";

export default async function SettingsPage() {
  const viewer = await getViewer();
  return (
    <>
      <PageHeader title="Settings" description="Your profile, workspace, notifications, security and data." />
      <div className="grid xl:grid-cols-2 gap-6">
        <Panel title="Profile">
          <form className="space-y-3">
            <label className="block text-sm">Name<input defaultValue={viewer.user.name} className={field} /></label>
            <label className="block text-sm">Email<input defaultValue={viewer.user.email} disabled className={`${field} opacity-60`} /></label>
            <button className="px-4 py-2 rounded-xl bg-[#00E5D1] text-[#070709] text-sm font-semibold">Save</button>
          </form>
        </Panel>
        <Panel title="Workspace">
          <form className="space-y-3">
            <label className="block text-sm">Workspace name<input defaultValue={viewer.workspace.name} className={field} /></label>
            <label className="block text-sm">Default AI model
              <select className={field}><option>Claude Sonnet</option><option>Gemini Flash</option><option>GPT</option></select>
            </label>
            <label className="block text-sm">Monthly credit cap (safety limit)<input type="number" defaultValue={50000} className={field} /></label>
            <button className="px-4 py-2 rounded-xl bg-[#00E5D1] text-[#070709] text-sm font-semibold">Save</button>
          </form>
        </Panel>
        <Panel title="Email notifications">
          <ul className="space-y-3 text-sm">
            {["Agent run failures", "Approvals needed", "Weekly usage summary", "Billing & credit alerts", "Product updates"].map((n, i) => (
              <li key={n} className="flex items-center justify-between">
                <span>{n}</span>
                <input type="checkbox" defaultChecked={i < 4} className="w-4 h-4 accent-[#00E5D1]" aria-label={n} />
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Security & data">
          <div className="space-y-4 text-sm">
            <div className="flex items-center justify-between"><span>Two-factor authentication</span><button className="px-3 py-1.5 rounded-lg border border-[#D5E1E3] dark:border-[#22222C] text-xs">Enable</button></div>
            <div className="flex items-center justify-between"><span>Export all workspace data (JSON)</span><button className="px-3 py-1.5 rounded-lg border border-[#D5E1E3] dark:border-[#22222C] text-xs">Export</button></div>
            <div className="flex items-center justify-between"><span className="text-red-600 dark:text-red-400">Delete account</span><button className="px-3 py-1.5 rounded-lg border border-red-500/40 text-red-600 dark:text-red-400 text-xs">Delete…</button></div>
            <p className="text-xs text-slate-500">Data is hosted in Canada. Deleting removes your data within 30 days (backups within 35).</p>
          </div>
        </Panel>
      </div>
    </>
  );
}
