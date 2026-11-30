import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { SHOWCASE_PROJECTS, TESTIMONIALS } from "@/data/siteData";
import { CtaBanner, Section } from "@/components/site/PageParts";
import { ParallaxImage } from "@/components/motion/ParallaxImage";

const getProject = (slug: string) => SHOWCASE_PROJECTS.find((p) => p.id === slug);

export function generateStaticParams() {
  return SHOWCASE_PROJECTS.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: `${p.title} — case study`, description: p.summary } : {};
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const quote = TESTIMONIALS.find((t) => t.company.toLowerCase().includes(p.client.split(" ")[0].toLowerCase()));
  const idx = SHOWCASE_PROJECTS.findIndex((x) => x.id === p.id);
  const next = SHOWCASE_PROJECTS[(idx + 1) % SHOWCASE_PROJECTS.length];

  return (
    <>
      <section className="px-6 lg:px-10 max-w-[1320px] mx-auto pt-12">
        <Link href="/work" className="inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-zinc-400 hover:text-[#008A7E] dark:hover:text-[#00E5D1]">
          <ArrowLeft className="w-4 h-4" /> All work
        </Link>
        <div className="mt-8 grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#008A7E] dark:text-[#00E5D1]">{p.category} · {p.client}</p>
            <h1 className="mt-3 font-heading text-4xl sm:text-6xl font-semibold tracking-[-0.03em] leading-[1.03]">{p.title}</h1>
          </div>
          <p className="lg:col-span-5 text-lg text-slate-600 dark:text-zinc-300">{p.summary}</p>
        </div>
      </section>
      <div className="px-6 lg:px-10 max-w-[1320px] mx-auto mt-10">
        <ParallaxImage src={p.image} alt={p.title} className="relative h-[46vh] min-h-[320px] rounded-3xl border border-[#D5E1E3] dark:border-[#22222C]" strength={12} />
      </div>
      <Section>
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-10">
            <div>
              <h2 className="font-heading text-2xl font-semibold">The challenge</h2>
              <p className="mt-3 text-[17px] leading-relaxed text-slate-600 dark:text-zinc-300">{p.challenge}</p>
            </div>
            <div>
              <h2 className="font-heading text-2xl font-semibold">What we built</h2>
              <p className="mt-3 text-[17px] leading-relaxed text-slate-600 dark:text-zinc-300">{p.solution}</p>
            </div>
            {quote && (
              <figure className="rounded-2xl border-l-4 border-[#00E5D1] bg-white/70 dark:bg-[#111116]/70 p-7">
                <blockquote className="font-heading text-xl leading-relaxed">“{quote.quote}”</blockquote>
                <figcaption className="mt-3 text-sm text-slate-500 dark:text-zinc-400">{quote.author} · {quote.role}</figcaption>
              </figure>
            )}
          </div>
          <aside className="lg:col-span-4 space-y-8">
            <div className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500 dark:text-zinc-400">Results</h2>
              <dl className="mt-4 space-y-4">
                {p.metrics.map((m) => (
                  <div key={m.label}>
                    <dd className="font-heading text-3xl font-semibold text-[#008A7E] dark:text-[#00E5D1] tabular-nums">{m.value}</dd>
                    <dt className="text-sm text-slate-600 dark:text-zinc-400">{m.label}</dt>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500 dark:text-zinc-400">Stack · {p.timeline}</h2>
              <ul className="mt-4 space-y-2">
                {p.stack.map((s) => (
                  <li key={s} className="flex items-center gap-2 text-sm"><Check className="w-4 h-4 text-[#008A7E] dark:text-[#00E5D1]" />{s}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Section>
      <section className="px-6 lg:px-10 max-w-[1320px] mx-auto">
        <Link href={`/work/${next.id}`} className="group block rounded-3xl border border-[#D5E1E3] dark:border-[#22222C] p-8 hover:border-[#00E5D1]/60 transition-colors">
          <div className="font-mono text-xs text-slate-500 dark:text-zinc-400">Next case study</div>
          <div className="mt-2 font-heading text-3xl font-semibold group-hover:text-[#008A7E] dark:group-hover:text-[#5CFFF0] transition-colors">{next.title} →</div>
        </Link>
      </section>
      <CtaBanner />
    </>
  );
}
