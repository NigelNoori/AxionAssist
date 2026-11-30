import type { Metadata } from "next";
import { INTEGRATIONS } from "@/data/marketing";
import { CtaBanner, PageHero, Section, StatusPill } from "@/components/site/PageParts";

export const metadata: Metadata = {
  title: "Integrations",
  description: "Connect Claude, Gemini, OpenAI, GitHub, Figma, Vercel, Slack, HubSpot and any MCP server.",
};

export default function IntegrationsPage() {
  const categories = Array.from(new Set(INTEGRATIONS.map((i) => i.category)));
  return (
    <>
      <PageHero eyebrow="Integrations" title="Works with the tools you already use" intro="Agents and projects connect to your models, code, design files and team chat. Credentials are encrypted and scoped to your workspace." />
      {categories.map((cat) => (
        <Section key={cat} className="!py-10">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-zinc-400 mb-5">{cat}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INTEGRATIONS.filter((i) => i.category === cat).map((i) => (
              <div key={i.name} className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white/85 dark:bg-[#111116]/75 p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#00E5D1]/12 border border-[#00E5D1]/25 flex items-center justify-center font-heading font-semibold text-[#008A7E] dark:text-[#00E5D1]">
                    {i.name[0]}
                  </div>
                  <StatusPill status={i.status} />
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold">{i.name}</h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-zinc-400">{i.description}</p>
              </div>
            ))}
          </div>
        </Section>
      ))}
      <CtaBanner title="Need a custom integration?" body="We build private connectors and MCP servers for your internal tools." />
    </>
  );
}
