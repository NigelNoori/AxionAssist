import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROCESS, SERVICES } from "@/data/marketing";
import { CtaBanner, PageHero, Section } from "@/components/site/PageParts";
import { ServiceIcon } from "@/components/site/ServiceIcon";

export const metadata: Metadata = {
  title: "Services",
  description: "Websites, AI chat assistants, AI phone & text receptionists, Google review automation and local marketing for Calgary small businesses.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={<>Everything a local business needs to <span className="text-axion-gradient">win more customers</span></>}
        intro="Pick one service or bundle them in a package. Every client gets a simple dashboard and a real person to call."
      />
      <Section>
        <div className="grid md:grid-cols-2 gap-6">
          {SERVICES.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="group rounded-3xl border border-[#D5E1E3] dark:border-[#22222C] bg-white/85 dark:bg-[#111116]/75 p-8 hover:border-[#008A7E]/60 dark:hover:border-[#00E5D1]/55 transition-colors">
              <span className="w-12 h-12 rounded-2xl border border-[#008A7E]/25 dark:border-[#00E5D1]/30 bg-[#00E5D1]/10 flex items-center justify-center">
                <ServiceIcon name={s.icon} />
              </span>
              <h2 className="mt-6 font-heading text-2xl font-semibold">{s.name}</h2>
              <p className="mt-2 text-[15px] text-slate-600 dark:text-zinc-400">{s.short}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {s.benefits.map((b) => (
                  <li key={b} className="px-3 py-1.5 rounded-full border border-[#D5E1E3] dark:border-[#2A2A38] text-xs text-slate-600 dark:text-zinc-300">{b}</li>
                ))}
              </ul>
              <div className="mt-6 pt-5 border-t border-[#D5E1E3] dark:border-[#22222C] flex items-center justify-between text-sm">
                <span className="text-slate-500 dark:text-zinc-400">From <b className="text-[#0B1215] dark:text-white">{s.priceFrom}</b> {s.priceNote}</span>
                <ArrowUpRight className="w-4 h-4 text-[#008A7E] dark:text-[#00E5D1] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </Section>
      <Section eyebrow="How it works" title="From first call to launch in 2–3 weeks">
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS.map((step, i) => (
            <li key={step.title} className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] p-6">
              <div className="font-mono text-xs text-[#008A7E] dark:text-[#00E5D1]">Step {i + 1}</div>
              <h3 className="mt-2 font-heading text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>
      <CtaBanner />
    </>
  );
}
