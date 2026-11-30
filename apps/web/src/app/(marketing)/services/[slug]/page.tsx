import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { SERVICES, getService } from "@/data/marketing";
import { Card, CtaBanner, Faq, PageHero, Section } from "@/components/site/PageParts";
import { ServiceIcon } from "@/components/site/ServiceIcon";
import { SHOWCASE_PROJECTS } from "@/data/siteData";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return { title: service.name, description: service.intro };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const related = SHOWCASE_PROJECTS.filter((p) =>
    service.slug === "ai-agents" ? p.category === "AI Agents" : service.slug === "web-development" ? p.category !== "AI Agents" : true,
  ).slice(0, 2);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <PageHero eyebrow={service.name} title={service.headline} intro={service.intro}>
        <div className="flex flex-wrap gap-3">
          <Link href={`/contact?service=${service.slug}`} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#00E5D1] text-[#070709] text-sm font-semibold hover:bg-[#26F7E5]">
            Start a {service.name.toLowerCase()} project <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/pricing" className="inline-flex items-center px-6 py-3 rounded-full border border-[#D5E1E3] dark:border-[#22222C] text-sm font-medium hover:border-[#00E5D1]">
            From {service.startingAt}
          </Link>
        </div>
        <dl className="mt-12 grid grid-cols-3 gap-6 max-w-2xl">
          {service.outcomes.map((o) => (
            <div key={o.label}>
              <dt className="sr-only">{o.label}</dt>
              <dd className="font-heading text-3xl sm:text-4xl font-semibold text-[#008A7E] dark:text-[#00E5D1] tabular-nums">{o.value}</dd>
              <dd className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-zinc-400">{o.label}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <Section eyebrow="What we deliver" title="Capabilities">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {service.offerings.map((o) => (
            <Card key={o.title} className="p-6">
              <ServiceIcon name={service.icon} />
              <h3 className="mt-4 font-heading text-lg font-semibold">{o.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">{o.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section eyebrow="Process" title="How the engagement runs">
        <ol className="relative grid md:grid-cols-4 gap-6">
          {service.process.map((step, i) => (
            <li key={step.title} className="relative">
              <div className="w-10 h-10 rounded-full border border-[#008A7E]/50 dark:border-[#00E5D1]/55 flex items-center justify-center font-mono text-sm text-[#008A7E] dark:text-[#00E5D1]">
                {i + 1}
              </div>
              <h3 className="mt-4 font-heading text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section eyebrow="Stack" title="Tools we use">
        <ul className="flex flex-wrap gap-3">
          {service.stack.map((t) => (
            <li key={t} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D5E1E3] dark:border-[#22222C] font-mono text-sm">
              <Check className="w-3.5 h-3.5 text-[#008A7E] dark:text-[#00E5D1]" /> {t}
            </li>
          ))}
        </ul>
      </Section>

      {related.length > 0 && (
        <Section eyebrow="Proof" title="Related work">
          <div className="grid md:grid-cols-2 gap-6">
            {related.map((p) => (
              <Link key={p.id} href={`/work/${p.id}`} className="group rounded-2xl overflow-hidden border border-[#D5E1E3] dark:border-[#22222C]">
                <div className="aspect-[16/9] overflow-hidden bg-[#0B0B10]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-5 flex items-center justify-between">
                  <div>
                    <h3 className="font-heading text-lg font-semibold">{p.title}</h3>
                    <p className="text-sm text-slate-500 dark:text-zinc-400">{p.outcome}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#008A7E] dark:text-[#00E5D1]" />
                </div>
              </Link>
            ))}
          </div>
        </Section>
      )}

      <Section eyebrow="FAQ" title="Common questions">
        <div className="max-w-3xl">
          <Faq items={service.faqs} />
        </div>
      </Section>
      <CtaBanner />
    </>
  );
}
