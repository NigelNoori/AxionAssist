"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { ArrowRight, Bot, Box, CalendarCheck, Check, ChevronDown, Code2, FileText, Server, Sparkles } from "lucide-react";
import { AI_AGENTS, LAUNCH_OFFER, WEB_EXTRAS, WEB_TIERS, getService } from "@/data/marketing";
import { ServiceIcon } from "@/components/site/ServiceIcon";
import { useMarketing } from "@/components/site/MarketingShell";
import { CurrencyCode, Money, MoneyRange } from "@/components/site/Currency";

/* ── 3D tilt card ─────────────────────────────────────────────────────────
   Tilts a few degrees toward the pointer with a turquoise glow that follows it.
   Off for touch screens and for people who prefer reduced motion. */
function TiltCard({ children, className = "", featured = false }: { children: React.ReactNode; className?: string; featured?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [5, -5]), { stiffness: 180, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 180, damping: 18 });
  const glow = useTransform([mx, my], ([x, y]: number[]) => `radial-gradient(420px circle at ${x * 100}% ${y * 100}%, rgba(0,229,209,0.16), transparent 60%)`);

  const move = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const leave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <div className="[perspective:1200px] h-full">
      <motion.div
        ref={ref}
        onPointerMove={move}
        onPointerLeave={leave}
        style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className={`group relative h-full rounded-3xl transition-shadow duration-300 ${
          featured
            ? "border-2 border-[#00E5D1] bg-[#EBF7F6] dark:bg-[#0C1617] shadow-[0_20px_60px_rgba(0,229,209,0.18)] dark:shadow-[0_0_0_1px_rgba(0,229,209,0.25),0_24px_80px_rgba(0,229,209,0.22)]"
            : "border border-[#D5E1E3] dark:border-[#22222C] bg-white/85 dark:bg-[#111116]/80 hover:border-[#00A898]/60 dark:hover:border-[#00E5D1]/50 hover:shadow-[0_20px_60px_rgba(0,229,209,0.12)] dark:hover:shadow-[0_0_40px_rgba(0,229,209,0.15)]"
        } ${className}`}
      >
        <motion.div aria-hidden="true" style={{ background: glow }} className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="relative h-full" style={reduce ? undefined : { transform: "translateZ(24px)" }}>
          {children}
        </div>
      </motion.div>
    </div>
  );
}

const TIER_ICON = { launchpad: FileText, business: Code2, interactive: Box } as const;

/* ── Web Engineering: 3 tiers ─────────────────────────────────────────── */
export function WebTierGrid() {
  const { openQuote } = useMarketing();
  return (
    <div className="grid lg:grid-cols-3 gap-6 items-stretch">
      {WEB_TIERS.map((t, i) => {
        const Icon = TIER_ICON[t.id];
        return (
          <TiltCard key={t.id} featured={t.featured}>
            <div className="p-8 h-full flex flex-col">
              {t.featured && (
                <span className="absolute -top-3 start-8 px-3 py-1 rounded-full bg-[#00E5D1] text-[#070709] font-mono text-[10.5px] font-semibold uppercase tracking-wide shadow-[0_0_20px_rgba(0,229,209,0.55)]">
                  Most popular
                </span>
              )}
              <div className="flex items-center justify-between">
                <span className="w-11 h-11 rounded-2xl border border-[#008A7E]/25 dark:border-[#00E5D1]/30 bg-[#00E5D1]/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[#007A70] dark:text-[#00E5D1]" />
                </span>
                <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-slate-600 dark:text-zinc-500">Tier {i + 1}</span>
              </div>
              <h3 className="mt-5 font-heading text-2xl font-semibold leading-tight">{t.name}</h3>
              <div className="mt-5 flex flex-wrap items-baseline gap-x-2">
                <MoneyRange min={t.min} max={t.max} className="font-heading text-3xl sm:text-[2.1rem] font-semibold tabular-nums text-[#0B1215] dark:text-white" />
                <CurrencyCode className="text-sm text-slate-600 dark:text-zinc-400" />
              </div>
              <p className="mt-4 text-sm text-slate-600 dark:text-zinc-400">
                <span className="font-semibold text-[#0B1215] dark:text-zinc-200">Best for:</span> {t.bestFor}
              </p>
              <ul className="mt-6 space-y-2.5 flex-1">
                {t.includes.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#007A70] dark:text-[#00E5D1]" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => openQuote(`Website — ${t.name}`)}
                className={`mt-8 inline-flex justify-center items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold cursor-pointer transition-colors ${
                  t.featured ? "bg-[#00E5D1] text-[#070709] hover:bg-[#26F7E5] shadow-[0_0_24px_rgba(0,229,209,0.4)]" : "border border-[#D5E1E3] dark:border-[#2A2A38] hover:border-[#00E5D1]"
                }`}
              >
                Get a quote <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </TiltCard>
        );
      })}
    </div>
  );
}

/* ── Add-ons & monthly care banner ────────────────────────────────────── */
export function WebExtrasBanner() {
  const icons = [Sparkles, Server];
  return (
    <div className="mt-8 rounded-3xl border border-[#008A7E]/30 dark:border-[#00E5D1]/25 bg-gradient-to-r from-[#00E5D1]/[0.07] via-transparent to-[#00E5D1]/[0.07] p-6 sm:p-8">
      <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#007A70] dark:text-[#00E5D1]">Optional add-ons & monthly care</p>
      <div className="mt-5 grid md:grid-cols-2 gap-5">
        {WEB_EXTRAS.map((x, i) => {
          const Icon = icons[i] ?? Sparkles;
          return (
            <div key={x.name} className="flex gap-4">
              <span className="w-10 h-10 shrink-0 rounded-xl bg-[#00E5D1]/12 border border-[#00E5D1]/30 flex items-center justify-center">
                <Icon className="w-5 h-5 text-[#007A70] dark:text-[#00E5D1]" />
              </span>
              <div>
                <h3 className="font-heading text-lg font-semibold">{x.name}</h3>
                <p className="mt-0.5 text-sm text-slate-600 dark:text-zinc-400">{x.body}</p>
                <p className="mt-2 text-sm">
                  {x.unit === "starting at" && <span className="text-slate-600 dark:text-zinc-400">Starting at </span>}
                  <b className="font-heading text-xl tabular-nums">
                    {x.max ? <MoneyRange min={x.min} max={x.max} /> : <span className="bidi-isolate">+<Money cad={x.min} /></span>}
                  </b>{" "}
                  <CurrencyCode className="text-slate-600 dark:text-zinc-400" />
                  {x.unit === "/month" && <span className="text-slate-600 dark:text-zinc-400">/month</span>}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── AI agents: interactive cards ─────────────────────────────────────── */
export function AiAgentCards() {
  const [open, setOpen] = useState<string | null>(null);
  const { openQuote } = useMarketing();
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {AI_AGENTS.map((a, i) => {
        const isOpen = open === a.slug;
        return (
          <TiltCard key={a.slug}>
            <div className="p-7 h-full flex flex-col">
              <div className="flex items-center justify-between">
                <span className="w-11 h-11 rounded-2xl border border-[#008A7E]/25 dark:border-[#00E5D1]/30 bg-[#00E5D1]/10 flex items-center justify-center">
                  <ServiceIcon name={a.icon} />
                </span>
                <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-slate-600 dark:text-zinc-500">Agent 0{i + 1}</span>
              </div>
              <h3 className="mt-5 font-heading text-xl font-semibold leading-snug">{a.name}</h3>
              <p className="mt-2 text-[15px] text-slate-600 dark:text-zinc-400">{a.short}</p>

              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : a.slug)}
                aria-expanded={isOpen}
                className="mt-4 self-start inline-flex items-center gap-1.5 text-sm font-medium text-[#007A70] dark:text-[#00E5D1] cursor-pointer"
              >
                What it does <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
              </button>
              <motion.div
                initial={false}
                animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <ul className="pt-3 space-y-2">
                  {(a.capabilities ?? []).map((c) => (
                    <li key={c} className="flex items-start gap-2 text-sm">
                      <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#007A70] dark:text-[#00E5D1]" />
                      {c}
                    </li>
                  ))}
                </ul>
              </motion.div>

              <div className="flex-1" />
              <div className="mt-6 pt-5 border-t border-[#D5E1E3] dark:border-[#22222C]">
                <div className="flex flex-wrap items-baseline gap-x-1.5">
                  <span className="text-sm text-slate-600 dark:text-zinc-400">Setup from</span>
                  <Money cad={a.fromCad ?? 0} className="font-heading text-2xl font-semibold tabular-nums" />
                  <CurrencyCode className="text-sm text-slate-600 dark:text-zinc-400" />
                  <span className="font-semibold tabular-nums">+ <Money cad={a.monthlyCad ?? 0} />/mo</span>
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openQuote(a.name)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#00E5D1] text-[#070709] text-sm font-semibold hover:bg-[#26F7E5] cursor-pointer"
                  >
                    Get started
                  </button>
                  <Link href={`/services/${a.slug}`} aria-label={`Learn more about ${a.name}`} className="inline-flex items-center gap-1 text-sm font-medium text-[#007A70] dark:text-[#00E5D1]">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </TiltCard>
        );
      })}
      <div className="rounded-3xl border border-dashed border-[#008A7E]/50 dark:border-[#00E5D1]/40 p-7 flex flex-col justify-center">
        <Bot className="w-8 h-8 text-[#007A70] dark:text-[#00E5D1]" />
        <h3 className="mt-4 font-heading text-xl font-semibold">Need a custom agent?</h3>
        <p className="mt-2 text-[15px] text-slate-600 dark:text-zinc-400">Intake, quoting, scheduling or research workflows — we design AI agents around how your business actually works.</p>
        <button type="button" onClick={() => openQuote("Custom AI agent")} className="mt-5 self-start inline-flex items-center gap-2 text-sm font-semibold text-[#007A70] dark:text-[#00E5D1] cursor-pointer">
          Request a Custom Quote <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

/* ── Founding Client Launch Offer ─────────────────────────────────────── */
export function LaunchOfferBanner() {
  const { openQuote } = useMarketing();
  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#00E5D1]/40 bg-[#EBF7F6] dark:bg-[#0A1314] p-7 sm:p-10">
      <div aria-hidden="true" className="absolute -top-24 -end-24 w-72 h-72 rounded-full bg-[#00E5D1]/20 blur-3xl" />
      <div className="relative flex flex-col lg:flex-row lg:items-center gap-6 justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#007A70] dark:text-[#00E5D1]">Founding Client Launch Offer · save 15%</p>
          <p className="mt-3 font-heading text-xl sm:text-2xl font-semibold leading-snug">{LAUNCH_OFFER.text}</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <Link href="/book" className="inline-flex justify-center items-center gap-2 px-5 py-3 rounded-full bg-[#00E5D1] text-[#070709] text-sm font-semibold hover:bg-[#26F7E5] shadow-[0_0_24px_rgba(0,229,209,0.4)]">
            <CalendarCheck className="w-4 h-4" /> Book a Free 15-Min Discovery Call
          </Link>
          <button type="button" onClick={() => openQuote("Website + AI agent bundle (Founding Client Launch Offer)")} className="inline-flex justify-center items-center gap-2 px-5 py-3 rounded-full border border-[#008A7E]/40 dark:border-[#00E5D1]/40 text-sm font-semibold hover:border-[#00E5D1] cursor-pointer">
            Request a Custom Quote
          </button>
        </div>
      </div>
      <p className="relative mt-6 text-xs text-slate-600 dark:text-zinc-400">{LAUNCH_OFFER.note}</p>
    </div>
  );
}

/* ── Pricing page tabs: Web Engineering | AI Agents ───────────────────── */
const TABS = [
  { id: "web", label: "Web Engineering", sub: "3D, Motion & Parallax", icon: Code2 },
  { id: "ai-agents", label: "Custom AI Agents", sub: "& Automation", icon: Bot },
] as const;
type TabId = (typeof TABS)[number]["id"];

export function PricingTabs() {
  const [tab, setTab] = useState<TabId>("web");
  useEffect(() => {
    const fromHash = () => setTab(location.hash === "#ai-agents" ? "ai-agents" : "web");
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);
  const choose = (id: TabId) => {
    setTab(id);
    history.replaceState(null, "", id === "web" ? location.pathname + location.search : "#ai-agents");
  };

  return (
    <div>
      <div role="tablist" aria-label="Pricing categories" className="mx-auto max-w-xl grid grid-cols-2 gap-1 p-1 rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white/70 dark:bg-[#0D0D12]/80 backdrop-blur">
        {TABS.map((t) => {
          const on = tab === t.id;
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={on}
              aria-controls={`panel-${t.id}`}
              onClick={() => choose(t.id)}
              className={`flex items-center justify-center gap-2.5 px-3 py-3 rounded-xl text-start cursor-pointer transition-all ${
                on ? "bg-[#00E5D1] text-[#070709] shadow-[0_0_24px_rgba(0,229,209,0.35)]" : "text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-[#16161D]"
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span className="leading-tight">
                <span className="block text-sm font-semibold">{t.label}</span>
                <span className={`block text-[11px] ${on ? "text-[#070709]/70" : "text-slate-600 dark:text-zinc-500"}`}>{t.sub}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-12">
        {tab === "web" ? (
          <motion.div key="web" id="panel-web" role="tabpanel" aria-labelledby="tab-web" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
            <h2 className="sr-only">Web Engineering (3D, Motion & Parallax)</h2>
            <WebTierGrid />
            <WebExtrasBanner />
          </motion.div>
        ) : (
          <motion.div key="ai" id="panel-ai-agents" role="tabpanel" aria-labelledby="tab-ai-agents" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight">
                Intelligent AI Agents That <span className="text-axion-gradient">Work 24/7</span>
              </h2>
              <p className="mt-3 text-slate-600 dark:text-zinc-400">Automate customer conversations, reputation management, lead follow-up, and content workflows.</p>
            </div>
            <AiAgentCards />
          </motion.div>
        )}
      </div>
    </div>
  );
}

/* ── Price pill on a service page, in the visitor's currency ──────────── */
export function ServicePriceTag({ slug }: { slug: string }) {
  const s = getService(slug);
  if (!s) return null;
  if (s.slug === "websites")
    return (
      <>
        From <b className="mx-1"><Money cad={750} /></b> <CurrencyCode />&nbsp;one-time · optional care plan&nbsp;<MoneyRange min={50} max={100} />/mo
      </>
    );
  if (!s.fromCad) return <>From <b className="mx-1">{s.priceFrom}</b> {s.priceNote}</>;
  return (
    <>
      From <b className="mx-1"><Money cad={s.fromCad} /></b> <CurrencyCode />&nbsp;setup + <Money cad={s.monthlyCad ?? 0} />/mo
    </>
  );
}
