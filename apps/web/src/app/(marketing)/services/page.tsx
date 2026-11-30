import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/marketing";
import { CtaBanner, PageHero, Section } from "@/components/site/PageParts";
import { ServiceIcon } from "@/components/site/ServiceIcon";
import { PROCESS_STEPS } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Services",
  description: "Web development, AI agents, design and marketing — one studio, one platform.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={<>Everything you need to <span className="text-axion-gradient">launch and grow</span>.</>}
        intro="Pick one service or combine them. Every engagement comes with full source ownership, weekly previews and a dedicated senior lead."
      />
      <Section>
        <div className="grid md:grid-cols-2 gap-6">
          {SERVICES.map((s, i) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group relative rounded-3xl border border-[#D5E1E3] dark:border-[#22222C] bg-white/85 dark:bg-[#111116]/75 p-8 hover:border-[#008A7E]/60 dark:hover:border-[#00E5D1]/55 transition-colors overflow-hidden"
            >
              <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 w-64 h-64 amber-glow-radial opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex items-center justify-between">
                <span className="w-12 h-12 rounded-2xl border border-[#008A7E]/25 dark:border-[#00E5D1]/30 bg-[#00E5D1]/10 flex items-center justify-center">
                  <ServiceIcon name={s.icon} />
                </span>
                <span className="font-mono text-xs text-slate-400 dark:text-zinc-500">0{i + 1}</span>
              </div>
              <h2 className="mt-6 font-heading text-2xl font-semibold text-[#0B1215] dark:text-white">{s.name}</h2>
              <p className="mt-2 text-[15px] text-slate-600 dark:text-zinc-400">{s.short}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {s.offerings.slice(0, 4).map((o) => (
                  <li key={o.title} className="px-3 py-1.5 rounded-full border border-[#D5E1E3] dark:border-[#2A2A38] text-xs text-slate-600 dark:text-zinc-300">
                    {o.title}
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-5 border-t border-[#D5E1E3] dark:border-[#22222C] flex items-center justify-between text-sm">
                <span className="text-slate-500 dark:text-zinc-400">From <span className="font-semibold text-[#0B1215] dark:text-white">{s.startingAt}</span></span>
                <span className="inline-flex items-center gap-1 font-medium text-[#008A7E] dark:text-[#00E5D1]">
                  Explore <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>
      <Section eyebrow="How we work" title="From concept to launch in weeks, not months">
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step) => (
            <li key={step.number} className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] p-6">
              <div className="font-mono text-xs text-[#008A7E] dark:text-[#00E5D1]">{step.number} · {step.duration}</div>
              <h3 className="mt-2 font-heading text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">{step.subtitle}</p>
            </li>
          ))}
        </ol>
      </Section>
      <CtaBanner />
    </>
  );
}
