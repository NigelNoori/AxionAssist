import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { ADD_ONS, PACKAGES, PRICING_FAQS } from "@/data/marketing";
import { CtaBanner, Faq, PageHero, Section } from "@/components/site/PageParts";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Simple packages for Calgary small businesses: website, AI assistant, phone & text receptionist and Google reviews. CAD, no long contracts.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        align="center"
        eyebrow="Pricing"
        title={<>Simple packages. <span className="text-axion-gradient">No long contracts.</span></>}
        intro="A one-time setup to build everything, then a monthly plan for hosting, your assistants and support. All prices in CAD, plus GST."
      />
      <Section>
        <div className="grid lg:grid-cols-3 gap-6">
          {PACKAGES.map((p) => (
            <div key={p.id} className={`relative rounded-3xl p-8 flex flex-col ${p.featured ? "border-2 border-[#00E5D1] bg-[#EBF7F6] dark:bg-[#0C1617] shadow-[0_20px_60px_rgba(0,229,209,0.15)]" : "border border-[#D5E1E3] dark:border-[#22222C] bg-white/85 dark:bg-[#111116]/75"}`}>
              {p.featured && <span className="absolute -top-3 start-8 px-3 py-1 rounded-full bg-[#00E5D1] text-[#070709] font-mono text-[10.5px] font-semibold uppercase tracking-wide">Most popular</span>}
              <h2 className="font-heading text-2xl font-semibold">{p.name}</h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">{p.tagline}</p>
              <div className="mt-6">
                <span className="font-heading text-4xl font-semibold tabular-nums">{p.setup}</span>
                <span className="ms-1.5 text-sm text-slate-500 dark:text-zinc-400">one-time setup</span>
              </div>
              <div className="mt-1 text-lg font-semibold tabular-nums">+ {p.monthly}<span className="text-sm font-normal text-slate-500 dark:text-zinc-400"> / month</span></div>
              <ul className="mt-6 space-y-2.5 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm"><Check className="w-4 h-4 mt-0.5 shrink-0 text-[#008A7E] dark:text-[#00E5D1]" />{f}</li>
                ))}
              </ul>
              <Link href={`/contact?service=${p.id}`} className={`mt-8 inline-flex justify-center px-5 py-3 rounded-full text-sm font-semibold transition-colors ${p.featured ? "bg-[#00E5D1] text-[#070709] hover:bg-[#26F7E5]" : "border border-[#D5E1E3] dark:border-[#2A2A38] hover:border-[#00E5D1]"}`}>
                Get started
              </Link>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-slate-500 dark:text-zinc-400">Already have a website? Add any assistant to it on its own.</p>
      </Section>

      <Section eyebrow="Add-ons" title="Pick only what you need">
        <div className="max-w-3xl divide-y divide-[#D5E1E3] dark:divide-[#22222C] border-y border-[#D5E1E3] dark:border-[#22222C]">
          {ADD_ONS.map((a) => (
            <div key={a.name} className="flex items-center justify-between gap-4 py-4">
              <span>{a.name}</span>
              <span className="font-semibold tabular-nums whitespace-nowrap">{a.price}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="FAQ" title="Pricing questions">
        <div className="max-w-3xl"><Faq items={PRICING_FAQS} /></div>
      </Section>
      <CtaBanner />
    </>
  );
}
