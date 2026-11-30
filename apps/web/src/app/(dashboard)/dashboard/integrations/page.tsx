import { CheckCircle2, Plug } from "lucide-react";
import { Button, PageHeader } from "@/components/dashboard/ui";
import { INTEGRATION_STATUS } from "@/lib/demo-data";

export const metadata = { title: "Integrations" };

export default function DashboardIntegrationsPage() {
  return (
    <>
      <PageHeader title="Integrations" description="Connect your tools. Credentials are encrypted (AES-256-GCM) and scoped to this workspace." />
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {INTEGRATION_STATUS.map((i) => (
          <div key={i.id} className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] p-5">
            <div className="flex items-center justify-between">
              <span className="w-10 h-10 rounded-xl bg-[#00E5D1]/10 border border-[#00E5D1]/25 flex items-center justify-center font-heading font-semibold text-[#008A7E] dark:text-[#00E5D1]">{i.name[0]}</span>
              {i.connected ? (
                <span className="inline-flex items-center gap-1 text-xs text-[#008A7E] dark:text-[#00E5D1]"><CheckCircle2 className="w-3.5 h-3.5" /> Connected</span>
              ) : (
                <span className="text-xs text-slate-500">Not connected</span>
              )}
            </div>
            <h2 className="mt-4 font-heading font-semibold">{i.name}</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">{i.detail}</p>
            <div className="mt-4">
              {i.connected ? (
                <Button size="sm" variant="danger">Disconnect</Button>
              ) : (
                <Button size="sm" href={`/api/integrations/${i.id}/install`} variant="primary"><Plug className="w-3.5 h-3.5" /> Connect</Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
