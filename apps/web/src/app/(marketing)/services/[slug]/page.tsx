import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { LISTED_SERVICES, SERVICES, getService } from "@/data/marketing";
import { ServicePriceTag, WebExtrasBanner, WebTierGrid } from "@/components/marketing/PricingSections";
import { Card, CtaBanner, Faq, PageHero, Section } from "@/components/site/PageParts";
import { ServiceIcon } from "@/components/site/ServiceIcon";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return { title: service.name, description: service.short, alternates: { canonical: `/services/${service.slug}` } };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const others = LISTED_SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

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
          <Link href="/book" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#00E5D1] text-[#070709] text-sm font-semibold hover:bg-[#26F7E5]">
            Book a free call <ArrowRight className="w-4 h-4" />
          </Link>
          <span className="inline-flex items-center px-6 py-3 rounded-full border border-[#D5E1E3] dark:border-[#22222C] text-sm">
            <ServicePriceTag slug={service.slug} />
          </span>
        </div>
        <ul className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 max-w-3xl">
          {service.benefits.map((b) => (
            <li key={b} className="flex items-center gap-2 text-sm font-medium"><Check className="w-4 h-4 text-[#007A70] dark:text-[#00E5D1]" />{b}</li>
          ))}
        </ul>
      </PageHero>

      {service.slug === "websites" && (
        <Section eyebrow="Packages · CAD" title="Web engineering pricing">
          <WebTierGrid />
          <WebExtrasBanner />
        </Section>
      )}

      <Section eyebrow="What you get" title="Features">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {service.features.map((o) => (
            <Card key={o.title} className="p-6">
              <ServiceIcon name={service.icon} />
              <h3 className="mt-4 font-heading text-lg font-semibold">{o.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">{o.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section eyebrow="How it works" title="Simple setup — we do the work">
        <ol className="grid md:grid-cols-4 gap-6">
          {service.howItWorks.map((step, i) => (
            <li key={step.title}>
              <div className="w-10 h-10 rounded-full bg-[#00E5D1] text-[#070709] flex items-center justify-center font-heading font-semibold">{i + 1}</div>
              <h3 className="mt-4 font-heading text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section eyebrow="Great for" title="Businesses we set this up for">
        <ul className="flex flex-wrap gap-3">
          {service.goodFor.map((t) => (
            <li key={t} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D5E1E3] dark:border-[#22222C] text-sm">
              <Check className="w-3.5 h-3.5 text-[#007A70] dark:text-[#00E5D1]" /> {t}
            </li>
          ))}
        </ul>
      </Section>

      <Section eyebrow="FAQ" title="Common questions">
        <div className="max-w-3xl"><Faq items={service.faqs} /></div>
      </Section>

      <Section eyebrow="Pairs well with" title="Other services">
        <div className="grid md:grid-cols-3 gap-5">
          {others.map((o) => (
            <Link key={o.slug} href={`/services/${o.slug}`} className="group rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] p-6 hover:border-[#00E5D1]/60 transition-colors">
              <ServiceIcon name={o.icon} />
              <h3 className="mt-3 font-heading text-lg font-semibold">{o.name}</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">From {o.priceFrom} {o.priceNote}</p>
            </Link>
          ))}
        </div>
      </Section>
      <CtaBanner />
    </>
  );
}
