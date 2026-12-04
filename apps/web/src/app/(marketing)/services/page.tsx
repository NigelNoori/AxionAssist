import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROCESS } from "@/data/marketing";
import { CurrencySwitch } from "@/components/site/Currency";
import { PageHero, Section } from "@/components/site/PageParts";
import { AiAgentCards, LaunchOfferBanner, WebExtrasBanner, WebTierGrid } from "@/components/marketing/PricingSections";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web engineering with 3D, motion and parallax, plus custom AI agents: website chatbot, AI phone & SMS receptionist, Google review agent, social media agent and marketing follow-up agent.",
};

function CategoryHeader({ n, title, intro, href, linkLabel }: { n: string; title: React.ReactNode; intro: string; href: string; linkLabel: string }) {
  return (
    <div className="mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
      <div className="max-w-2xl">
        <p className="font-mono text-xs tracking-[0.24em] uppercase text-[#007A70] dark:text-[#00E5D1]">Category {n}</p>
        <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-semibold tracking-tight">{title}</h2>
        <p className="mt-3 text-slate-600 dark:text-zinc-400">{intro}</p>
      </div>
      <Link href={href} className="inline-flex items-center gap-1.5 text-sm font-medium text-[#007A70] dark:text-[#00E5D1] whitespace-nowrap">
        {linkLabel} <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={<>Websites that move. <span className="text-axion-gradient">AI agents that work 24/7.</span></>}
        intro="Two things we do well: custom web engineering with 3D, motion and parallax — and AI agents that automate customer conversations, reviews, follow-up and content. Pick one, or bundle both."
      />

      <Section id="web-engineering">
        <CategoryHeader
          n="01"
          title={<>Web Engineering <span className="text-axion-gradient">(3D, Motion & Parallax)</span></>}
          intro="From a one-page academic portfolio to a full business site with interactive 3D — fast, mobile-first and built to be found on Google."
          href="/services/websites"
          linkLabel="How we build websites"
        />
        <WebTierGrid />
        <WebExtrasBanner />
      </Section>

      <Section id="ai-agents">
        <CategoryHeader
          n="02"
          title={<>Custom AI Agents <span className="text-axion-gradient">& Automation</span></>}
          intro="Intelligent AI agents that work 24/7 — automating customer conversations, reputation management, lead follow-up, and content workflows."
          href="/pricing#ai-agents"
          linkLabel="Compare AI agent pricing"
        />
        <AiAgentCards />
      </Section>

      <Section>
        <LaunchOfferBanner />
      </Section>

      <Section eyebrow="How it works" title="From first call to launch in 1–3 weeks">
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS.map((step, i) => (
            <li key={step.title} className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] p-6">
              <div className="font-mono text-xs text-[#007A70] dark:text-[#00E5D1]">Step {i + 1}</div>
              <h3 className="mt-2 font-heading text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section className="!pt-0">
        <CurrencySwitch />
      </Section>
    </>
  );
}
