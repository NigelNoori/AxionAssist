import { Badge, PageHeader, Panel } from "@/components/dashboard/ui";
import { requireMasterAdmin } from "@/lib/admin/session";
import { SITE } from "@/lib/site";

export const metadata = { title: "Settings" };

const field = "mt-1 w-full rounded-xl border border-[#D5E1E3] dark:border-[#22222C] bg-transparent px-3.5 py-2 text-sm outline-none focus:border-[#00E5D1]";

export default async function AdminSettingsPage() {
  await requireMasterAdmin("/admin/settings");
  const services = [
    ["Database", !!process.env.DATABASE_URL],
    ["Client sign-in (Google / email link)", !!process.env.AUTH_SECRET],
    ["Stripe billing", !!process.env.STRIPE_SECRET_KEY],
    ["Email (Resend)", !!process.env.RESEND_API_KEY],
    ["AI — Anthropic", !!process.env.ANTHROPIC_API_KEY],
    ["AI — Google Gemini", !!process.env.GOOGLE_GENERATIVE_AI_API_KEY],
    ["Agents service", !!process.env.AGENTS_SERVICE_URL],
  ] as const;
  return (
    <>
      <PageHeader title="Settings" description="Master admin only. Company details and service connections." />
      <div className="grid xl:grid-cols-2 gap-6">
        <Panel title="Company">
          <form className="space-y-3">
            <label className="block text-sm">Business name<input defaultValue={SITE.name} className={field} /></label>
            <label className="block text-sm">Public phone<input defaultValue={SITE.phone} className={field} /></label>
            <label className="block text-sm">Public email<input defaultValue={SITE.email} className={field} /></label>
            <label className="block text-sm">Location<input defaultValue={SITE.location} className={field} /></label>
            <p className="text-xs text-slate-500 dark:text-zinc-400">These come from <code className="font-mono">src/lib/site.ts</code> — edit there to change them on the website.</p>
          </form>
        </Panel>
        <Panel title="Service connections" padded={false}>
          <ul className="divide-y divide-[#D5E1E3] dark:divide-[#22222C]">
            {services.map(([name, on]) => (
              <li key={name} className="px-5 py-3 flex items-center justify-between text-sm"><span>{name}</span><Badge tone={on ? "connected" : "draft"}>{on ? "connected" : "not set"}</Badge></li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
