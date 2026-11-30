import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { CREDIT_PACKS, PRICING_FAQS } from "@/data/marketing";
import { PRICING_TIERS } from "@/data/siteData";
import { PlatformPricing } from "@/components/site/PlatformPricing";
import { CtaBanner, Faq, PageHero, Section } from "@/components/site/PageParts";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Self-serve platform plans with AI credits, plus fixed-milestone studio engagements.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        align="center"
        eyebrow="Pricing"
        title={<>Simple plans. <span className="text-axion-gradient">Real results.</span></>}
        intro="Use the platform yourself, or have our studio build it for you. All prices in CAD."
      />
      <Section eyebrow="Platform" title="Self-serve plans">
        <PlatformPricing />
        <div className="mt-12 rounded-3xl border border-[#D5E1E3] dark:border-[#22222C] p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="font-heading text-xl font-semibold">Need more AI credits?</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">Top up any time. Packs never expire.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {CREDIT_PACKS.map((p) => (
              <div key={p.credits} className="px-5 py-3 rounded-2xl border border-[#D5E1E3] dark:border-[#2A2A38] text-center">
                <div className="font-heading text-lg font-semibold tabular-nums">{p.credits.toLocaleString("en-CA")}</div>
                <div className="text-xs text-slate-500 dark:text-zinc-400">credits · ${p.price}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section eyebrow="Studio" title="Done-for-you engagements" intro="Fixed milestones, weekly previews and full source-code ownership.">
        <div className="grid lg:grid-cols-3 gap-6">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`rounded-3xl p-7 flex flex-col ${
                tier.featured ? "border border-[#008A7E]/65 dark:border-[#00E5D1]/65 bg-[#EBF7F6] dark:bg-[#0E1517]" : "border border-[#D5E1E3] dark:border-[#22222C] bg-white/85 dark:bg-[#111116]/75"
              }`}
            >
              <div className="font-mono text-xs text-slate-500 dark:text-zinc-400">{tier.timeline}</div>
              <h3 className="mt-2 font-heading text-xl font-semibold">{tier.name}</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">{tier.tagline}</p>
              <div className="mt-5 font-heading text-3xl font-semibold tabular-nums">{tier.priceRange}</div>
              <ul className="mt-5 space-y-2.5 flex-1">
                {tier.includes.map((i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#008A7E] dark:text-[#00E5D1]" /> {i}
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="mt-7 inline-flex justify-center px-5 py-3 rounded-full border border-[#D5E1E3] dark:border-[#2A2A38] hover:border-[#00E5D1] text-sm font-semibold">
                {tier.ctaLabel}
              </Link>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="FAQ" title="Pricing questions">
        <div className="max-w-3xl">
          <Faq items={PRICING_FAQS} />
        </div>
      </Section>
      <CtaBanner />
    </>
  );
}
