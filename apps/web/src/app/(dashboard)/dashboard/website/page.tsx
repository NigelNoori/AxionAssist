import { Check, Circle, ExternalLink } from "lucide-react";
import { Button, PageHeader, Panel } from "@/components/dashboard/ui";
import { ApproveButton } from "@/components/client/ApproveButton";
import { WEBSITE_PROJECT as P } from "@/lib/demo-data";

export const metadata = { title: "Website" };

export default function WebsitePage() {
  return (
    <>
      <PageHeader
        title="Your website"
        description={P.name}
        actions={
          <>
            <Button href="/dashboard/requests">Request a change</Button>
            <a href={P.previewUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#00E5D1] text-[#070709] text-sm font-semibold">Open preview <ExternalLink className="w-4 h-4" /></a>
          </>
        }
      />
      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-6">
        <Panel title="Progress">
          <div className="flex items-center justify-between text-sm mb-2"><span>Stage: <b>{P.stage}</b></span><span className="font-mono">{P.progress}%</span></div>
          <div className="h-2.5 rounded-full bg-[#D5E1E3] dark:bg-[#22222C] overflow-hidden"><div className="h-full bg-gradient-to-r from-[#008A7E] to-[#00E5D1]" style={{ width: `${P.progress}%` }} /></div>
          <ol className="mt-6 space-y-4">
            {P.stages.map((s) => (
              <li key={s.name} className="flex items-center gap-3">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center ${s.status === "done" ? "bg-[#00E5D1] text-[#070709]" : s.status === "current" ? "border-2 border-[#00E5D1] text-[#007A70] dark:text-[#00E5D1]" : "border border-[#D5E1E3] dark:border-[#2A2A38] text-slate-400"}`}>
                  {s.status === "done" ? <Check className="w-4 h-4" /> : <Circle className="w-2.5 h-2.5 fill-current" />}
                </span>
                <span className={`flex-1 text-sm ${s.status === "current" ? "font-semibold" : ""}`}>{s.name}</span>
                <span className="text-xs text-slate-500 dark:text-zinc-400">{s.date}</span>
              </li>
            ))}
          </ol>
          {P.stage === "Your review" && (
            <div className="mt-6 rounded-xl bg-[#00E5D1]/10 border border-[#00E5D1]/30 p-4 text-sm">
              <b>Your turn:</b> open the preview, then approve it or send us the changes you want. We launch within 2 business days of approval.
              <div className="mt-3 flex flex-wrap gap-2">
                <ApproveButton />
                <Button href="/dashboard/requests" size="sm">Send changes</Button>
              </div>
            </div>
          )}
        </Panel>
        <Panel title="Updates from your team">
          <ol className="space-y-4">
            {P.updates.map((u) => (
              <li key={u.date} className="text-sm">
                <div className="text-xs font-mono text-slate-500 dark:text-zinc-400">{u.date}</div>
                <div className="mt-0.5">{u.text}</div>
              </li>
            ))}
          </ol>
          <div className="mt-6 pt-4 border-t border-[#D5E1E3] dark:border-[#22222C] text-sm text-slate-600 dark:text-zinc-400">
            Live site: <a href={P.liveUrl} target="_blank" rel="noreferrer" className="text-[#007A70] dark:text-[#00E5D1]">{P.liveUrl.replace("https://", "")}</a><br />
            Hosting, SSL, backups and updates are included in your plan.
          </div>
        </Panel>
      </div>
    </>
  );
}
