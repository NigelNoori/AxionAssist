"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Car,
  Check,
  Globe,
  Heart,
  MapPin,
  Mail,
  Megaphone,
  Share2,
  MessageSquare,
  PhoneCall,
  PhoneMissed,
  Scissors,
  Star,
  Store,
  Clock,
  UtensilsCrossed,
  Wrench,
  FileWarning,
  Repeat,
} from "lucide-react";
import { PlatformPreview } from "@/components/marketing/PlatformPreview";
import { LogoMarquee } from "@/components/marketing/LogoMarquee";
import { Faq } from "@/components/site/PageParts";
import { useMarketing } from "@/components/site/MarketingShell";
import { CurrencyCode, Money, MoneyRange } from "@/components/site/Currency";
import { INDUSTRIES, LISTED_SERVICES, PRICING_FAQS, PROCESS, WEB_TIERS, WHY_US } from "@/data/marketing";

const SERVICE_ICON = { globe: Globe, message: MessageSquare, phone: PhoneCall, star: Star, share: Share2, mail: Mail, megaphone: Megaphone } as const;
const INDUSTRY_ICON = { wrench: Wrench, heart: Heart, utensils: UtensilsCrossed, scissors: Scissors, car: Car, store: Store } as const;

const PROBLEMS = [
  { icon: PhoneMissed, problem: "Missing calls while you’re on a job", fix: "AI answers, texts back and books the appointment." },
  { icon: Repeat, problem: "Answering the same questions all day", fix: "A chat assistant that knows your prices, hours and services." },
  { icon: Star, problem: "Happy customers never leave reviews", fix: "Automatic review requests after every visit." },
  { icon: FileWarning, problem: "An old website nobody finds", fix: "A fast, modern site set up for local Google search." },
];

const DEMO_PROMPTS = [
  "Do you build websites for plumbers?",
  "How does the AI phone receptionist work?",
  "What would a website + chat assistant cost?",
];

const fade = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
};

function SectionTitle({ eyebrow, title, intro }: { eyebrow: string; title: React.ReactNode; intro?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#007A70] dark:text-[#00E5D1]">{eyebrow}</p>
      <h2 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.1] text-[#0B1215] dark:text-white">{title}</h2>
      {intro && <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-slate-600 dark:text-zinc-400">{intro}</p>}
    </div>
  );
}

/** Everything on the home page below the 3D hero. */
export function HomeSections({ showDemo = true }: { showDemo?: boolean }) {
  const { openQuote, openAi } = useMarketing();

  return (
    <>
      <LogoMarquee />

      {/* Problems → fixes */}
      <section className="py-20 sm:py-24 px-6 lg:px-10 max-w-[1320px] mx-auto">
        <SectionTitle eyebrow="Sound familiar?" title="We fix the things that cost small businesses customers" />
        <div className="mt-12 grid sm:grid-cols-2 gap-5">
          {PROBLEMS.map((p, i) => (
            <motion.div key={p.problem} {...fade} transition={{ ...fade.transition, delay: i * 0.06 }} className="flex gap-4 rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white/85 dark:bg-[#111116]/75 p-6">
              <span className="w-11 h-11 shrink-0 rounded-xl bg-[#00E5D1]/12 border border-[#00E5D1]/30 flex items-center justify-center">
                <p.icon className="w-5 h-5 text-[#007A70] dark:text-[#00E5D1]" />
              </span>
              <div>
                <h3 className="font-heading text-lg font-semibold">{p.problem}</h3>
                <p className="mt-1.5 text-[15px] text-slate-600 dark:text-zinc-400 flex items-start gap-2">
                  <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#007A70] dark:text-[#00E5D1]" /> {p.fix}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 sm:py-24 px-6 lg:px-10 border-t border-[#D5E1E3] dark:border-[#22222C]/70">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionTitle eyebrow="What we do" title="Everything you need to win more local customers" />
            <Link href="/pricing" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#007A70] dark:text-[#00E5D1] whitespace-nowrap">
              See packages & pricing <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {LISTED_SERVICES.map((s) => {
              const Icon = SERVICE_ICON[s.icon];
              return (
                <div key={s.slug} className="h-full">
                  <Link href={`/services/${s.slug}`} className="group h-full flex flex-col rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white/90 dark:bg-[#111116]/80 p-7 hover:border-[#008A7E]/60 dark:hover:border-[#00E5D1]/55 transition-colors">
                    <span className="w-12 h-12 rounded-2xl bg-[#00E5D1]/12 border border-[#00E5D1]/30 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#007A70] dark:text-[#00E5D1]" />
                    </span>
                    <h3 className="mt-5 font-heading text-xl font-semibold">{s.name}</h3>
                    <p className="mt-2 text-[15px] text-slate-600 dark:text-zinc-400 flex-1">{s.short}</p>
                    <div className="mt-5 pt-4 border-t border-[#D5E1E3] dark:border-[#22222C] flex items-center justify-between text-sm">
                      <span className="text-slate-600 dark:text-zinc-400">From <b className="text-[#0B1215] dark:text-white"><Money cad={s.fromCad ?? 0} /></b>{s.monthlyCad && <> + <Money cad={s.monthlyCad} />/mo</>}</span>
                      <span className="inline-flex items-center gap-1 font-medium text-[#007A70] dark:text-[#00E5D1]">Learn more <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" /></span>
                    </div>
                  </Link>
                </div>
              );
            })}
            <div className="sm:col-span-2 lg:col-span-3 rounded-2xl border border-dashed border-[#008A7E]/50 dark:border-[#00E5D1]/40 p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div>
                <h3 className="font-heading text-xl font-semibold">Not sure what you need?</h3>
                <p className="mt-2 text-[15px] text-slate-600 dark:text-zinc-400">Book a free 15-minute call and we’ll recommend the simplest setup for your business.</p>
              </div>
              <Link href="/book" className="shrink-0 self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00E5D1] text-[#070709] text-sm font-semibold">
                Book a free call <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Live demo */}
      <section className="py-20 sm:py-24 px-6 lg:px-10 border-t border-[#D5E1E3] dark:border-[#22222C]/70 bg-[#ECF2F3]/60 dark:bg-[#0A0A0E]">
        <div className="max-w-[1320px] mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <SectionTitle
            eyebrow="Try it yourself"
            title="Talk to an AI assistant like the one we’d build for you"
            intro="The chat bubble on this page is a live example. Ask it anything a customer might ask — it answers in seconds and can book a call."
          />
          <div className="space-y-3">
            {DEMO_PROMPTS.map((p) => (
              <button
                key={p}
                onClick={() => openAi(p)}
                className="w-full flex items-center justify-between gap-4 text-start px-5 py-4 rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#111116] hover:border-[#00E5D1] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-3 text-[15px]"><MessageSquare className="w-4 h-4 text-[#007A70] dark:text-[#00E5D1]" /> “{p}”</span>
                <ArrowRight className="w-4 h-4 text-slate-600" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 sm:py-24 px-6 lg:px-10 max-w-[1320px] mx-auto">
        <SectionTitle eyebrow="Who we help" title="Made for local businesses like yours" />
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-3 gap-4">
          {INDUSTRIES.map((ind) => {
            const Icon = INDUSTRY_ICON[ind.icon];
            return (
              <div key={ind.name} className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] p-5 sm:p-6">
                <Icon className="w-6 h-6 text-[#007A70] dark:text-[#00E5D1]" />
                <h3 className="mt-3 font-heading text-base sm:text-lg font-semibold">{ind.name}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">{ind.examples}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 sm:py-24 px-6 lg:px-10 border-t border-[#D5E1E3] dark:border-[#22222C]/70">
        <div className="max-w-[1320px] mx-auto">
          <SectionTitle eyebrow="How it works" title="Up and running in 2–3 weeks" />
          <ol className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS.map((step, i) => (
              <motion.li key={step.title} {...fade} transition={{ ...fade.transition, delay: i * 0.08 }} className="relative rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] p-6">
                <span className="w-10 h-10 rounded-full bg-[#00E5D1] text-[#070709] font-heading font-semibold flex items-center justify-center">{i + 1}</span>
                <h3 className="mt-4 font-heading text-lg font-semibold">{step.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-zinc-400">{step.body}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* Dashboard preview */}
      <PlatformPreview showDemo={showDemo} />

      {/* Packages */}
      <section className="py-20 sm:py-24 px-6 lg:px-10 border-t border-[#D5E1E3] dark:border-[#22222C]/70">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionTitle eyebrow="Pricing · launch-stage rates" title="Web engineering packages" intro="Custom websites with motion, parallax and 3D. Prices in CAD (USD on the pricing page)." />
            <Link href="/pricing" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#007A70] dark:text-[#00E5D1] whitespace-nowrap">
              Full pricing & AI agents <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="mt-12 grid lg:grid-cols-3 gap-6">
            {WEB_TIERS.map((p) => (
              <div key={p.id} className={`relative rounded-3xl p-7 flex flex-col ${p.featured ? "border-2 border-[#00E5D1] bg-[#EBF7F6] dark:bg-[#0C1617] shadow-[0_0_40px_rgba(0,229,209,0.12)]" : "border border-[#D5E1E3] dark:border-[#22222C] bg-white/85 dark:bg-[#111116]/75"}`}>
                {p.featured && <span className="absolute -top-3 start-7 px-3 py-1 rounded-full bg-[#00E5D1] text-[#070709] font-mono text-[10.5px] font-semibold uppercase tracking-wide">Most popular</span>}
                <h3 className="font-heading text-xl font-semibold">{p.name}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">{p.bestFor}</p>
                <div className="mt-5 font-heading text-3xl font-semibold tabular-nums"><MoneyRange min={p.min} max={p.max} /> <CurrencyCode className="text-sm font-normal text-slate-600" /></div>
                <ul className="mt-5 space-y-2 flex-1">
                  {p.includes.slice(0, 4).map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm"><Check className="w-4 h-4 mt-0.5 shrink-0 text-[#007A70] dark:text-[#00E5D1]" />{f}</li>
                  ))}
                </ul>
                <button onClick={() => openQuote(`Website — ${p.name}`)} className={`mt-6 px-5 py-3 rounded-full text-sm font-semibold cursor-pointer ${p.featured ? "bg-[#00E5D1] text-[#070709]" : "border border-[#D5E1E3] dark:border-[#2A2A38] hover:border-[#00E5D1]"}`}>
                  Get a quote
                </button>
              </div>
            ))}
          </div>
          <Link href="/pricing#ai-agents" className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-[#008A7E]/30 dark:border-[#00E5D1]/30 bg-[#00E5D1]/[0.06] px-6 py-5 hover:border-[#00E5D1] transition-colors">
            <span><b className="font-heading text-lg">AI agents that work 24/7</b> <span className="text-sm text-slate-600 dark:text-zinc-400">— chatbot, phone & SMS receptionist, reviews, social media and follow-up. Setup from <Money cad={450} /> <CurrencyCode />.</span></span>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#007A70] dark:text-[#00E5D1] whitespace-nowrap">See AI agent pricing <ArrowRight className="w-4 h-4" /></span>
          </Link>
        </div>
      </section>

      {/* Why us */}
      <section className="py-20 sm:py-24 px-6 lg:px-10 border-t border-[#D5E1E3] dark:border-[#22222C]/70">
        <div className="max-w-[1320px] mx-auto grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <SectionTitle eyebrow="Why Oculon Studio" title="A local partner, not a faceless agency" />
            <div className="mt-6 space-y-2 text-sm text-slate-600 dark:text-zinc-400">
              <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#007A70] dark:text-[#00E5D1]" /> Based in Calgary · clients across Canada & beyond</p>
              <p className="flex items-center gap-2"><Clock className="w-4 h-4 text-[#007A70] dark:text-[#00E5D1]" /> Reply within one business day</p>
            </div>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {WHY_US.map((w) => (
              <div key={w.title} className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] p-6">
                <h3 className="font-heading text-lg font-semibold">{w.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-zinc-400">{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-24 px-6 lg:px-10 border-t border-[#D5E1E3] dark:border-[#22222C]/70">
        <div className="max-w-3xl mx-auto">
          <SectionTitle eyebrow="Questions" title="Frequently asked" />
          <div className="mt-10"><Faq items={PRICING_FAQS} /></div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="px-6 lg:px-10 max-w-[1320px] mx-auto py-12">
        <div className="relative overflow-hidden rounded-3xl bg-[#070709] text-white p-10 sm:p-14 text-center">
          <div aria-hidden="true" className="absolute inset-0 bg-architectural-grid opacity-50" />
          <div aria-hidden="true" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] amber-glow-radial" />
          <div className="relative">
            <h2 className="font-heading text-3xl sm:text-5xl font-semibold">Ready to stop missing customers?</h2>
            <p className="mt-4 text-zinc-300 max-w-xl mx-auto">Book a free 15-minute call. We’ll look at your website, calls and reviews and show you what we’d do — no obligation.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/book" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#00E5D1] text-[#070709] font-semibold">
                Book a free call <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/contact" className="inline-flex items-center px-7 py-3.5 rounded-full border border-white/25 font-medium hover:border-[#00E5D1]">Contact us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
