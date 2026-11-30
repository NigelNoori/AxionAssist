import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SHOWCASE_PROJECTS, TESTIMONIALS } from "@/data/siteData";
import { CtaBanner, PageHero, Section } from "@/components/site/PageParts";
import { ParallaxImage } from "@/components/motion/ParallaxImage";

export const metadata: Metadata = {
  title: "Work & case studies",
  description: "3D websites, AI agents and SaaS platforms we've shipped — with the results.",
};

export default function WorkPage() {
  return (
    <>
      <PageHero eyebrow="Selected work" title="Results, not just pretty pixels" intro="A selection of flagship builds. Each case study shows the problem, what we built and the numbers after launch." />
      <Section>
        <div className="space-y-8">
          {SHOWCASE_PROJECTS.map((p, i) => (
            <Link
              key={p.id}
              href={`/work/${p.id}`}
              className={`group grid lg:grid-cols-2 rounded-3xl overflow-hidden border border-[#D5E1E3] dark:border-[#22222C] bg-white/85 dark:bg-[#111116]/75 hover:border-[#008A7E]/60 dark:hover:border-[#00E5D1]/55 transition-colors ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}
            >
              <ParallaxImage src={p.image} alt={p.title} className="relative min-h-[280px] lg:min-h-[380px]" strength={10} />
              <div className="p-8 sm:p-10 flex flex-col justify-center">
                <div className="font-mono text-xs text-[#008A7E] dark:text-[#00E5D1]">{p.category} · {p.timeline}</div>
                <h2 className="mt-3 font-heading text-3xl font-semibold">{p.title}</h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-zinc-500">{p.client}</p>
                <p className="mt-4 text-slate-600 dark:text-zinc-400">{p.summary}</p>
                <div className="mt-6 grid grid-cols-3 gap-4">
                  {p.metrics.slice(0, 3).map((m) => (
                    <div key={m.label}>
                      <div className="font-heading text-2xl font-semibold text-[#008A7E] dark:text-[#00E5D1] tabular-nums">{m.value}</div>
                      <div className="text-xs text-slate-500 dark:text-zinc-400">{m.label}</div>
                    </div>
                  ))}
                </div>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-[#008A7E] dark:text-[#00E5D1]">
                  Read case study <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>
      <Section eyebrow="Client impact" title="What clients say">
        <div className="grid md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t) => (
            <figure key={t.id} className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] p-7">
              <div className="font-mono text-sm text-[#008A7E] dark:text-[#00E5D1]">{t.metric}</div>
              <blockquote className="mt-3 font-heading text-lg leading-relaxed">“{t.quote}”</blockquote>
              <figcaption className="mt-4 text-sm text-slate-500 dark:text-zinc-400">{t.author} · {t.role}, {t.company}</figcaption>
            </figure>
          ))}
        </div>
      </Section>
      <CtaBanner />
    </>
  );
}
