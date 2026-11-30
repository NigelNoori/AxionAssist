import { Bot, Globe } from "lucide-react";
import { Button, PageHeader } from "@/components/dashboard/ui";
import { TEMPLATES } from "@/lib/demo-data";

export const metadata = { title: "Templates" };

export default function TemplatesPage() {
  return (
    <>
      <PageHeader title="Templates" description="Start from a proven agent or website and customize it." />
      {(["agent", "website"] as const).map((kind) => (
        <section key={kind} className="mb-10">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500 mb-4">{kind === "agent" ? "Agents" : "Websites"}</h2>
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {TEMPLATES.filter((t) => t.kind === kind).map((t) => (
              <div key={t.id} className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] p-5 flex flex-col">
                <span className="w-10 h-10 rounded-xl bg-[#00E5D1]/10 border border-[#00E5D1]/25 flex items-center justify-center">
                  {kind === "agent" ? <Bot className="w-5 h-5 text-[#008A7E] dark:text-[#00E5D1]" /> : <Globe className="w-5 h-5 text-[#008A7E] dark:text-[#00E5D1]" />}
                </span>
                <h3 className="mt-4 font-heading font-semibold">{t.name}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400 flex-1">{t.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-slate-500 tabular-nums">{t.uses.toLocaleString("en-CA")} uses</span>
                  <Button size="sm" href={kind === "agent" ? "/dashboard/agents/new" : "/dashboard/projects/landing-v2"}>Use</Button>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
