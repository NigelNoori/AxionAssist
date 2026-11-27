import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Bot,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  Cpu,
  Globe,
  Layers,
  Menu,
  Moon,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  X,
  Zap,
  AudioLines,
} from "lucide-react";

import { BrandLogo } from "./components/BrandLogo";
import { MagneticButton } from "./components/MagneticButton";
import { TiltCard } from "./components/TiltCard";
import { HeroSculpture3D } from "./components/HeroSculpture3D";
import { PlaygroundStrip } from "./components/PlaygroundStrip";
import { GlobalNetworkGlobe } from "./components/GlobalNetworkGlobe";
import { InsightVisual } from "./components/InsightVisual";
import { AiAgentDrawer } from "./components/AiAgentDrawer";
import { KineticCounter } from "./components/KineticCounter";
import {
  ArticleModal,
  ProjectQuoteModal,
  ShowcaseModal,
} from "./components/InteractiveModals";
import {
  CAPABILITIES,
  GENERATED_IMAGES,
  INSIGHTS_ARTICLES,
  PRICING_TIERS,
  PROCESS_STEPS,
  QUICK_AI_PROMPTS,
  SHOWCASE_PROJECTS,
  TECH_STACK_ITEMS,
  TESTIMONIALS,
  InsightArticle,
  ShowcaseCategory,
  ShowcaseProject,
} from "./data/siteData";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "3D & Motion", href: "#motion-playground" },
  { label: "AI Agents", href: "#ai-agents" },
  { label: "Showcase", href: "#showcase" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "Insights", href: "#insights" },
] as const;

const FILTER_TABS: ShowcaseCategory[] = [
  "All",
  "3D & Parallax",
  "AI Agents",
  "Business & SaaS",
];

function CapabilityIcon({ name }: { name: (typeof CAPABILITIES)[number]["iconName"] }) {
  const cls = "w-5 h-5 text-[#008A7E] dark:text-[#00E5D1]";
  switch (name) {
    case "box":
      return <Box className={cls} />;
    case "layers":
      return <Layers className={cls} />;
    case "bot":
      return <Bot className={cls} />;
    case "globe":
      return <Globe className={cls} />;
    case "sparkles":
      return <Sparkles className={cls} />;
    case "cpu":
      return <Cpu className={cls} />;
  }
}

function ProcessIcon({ name }: { name: (typeof PROCESS_STEPS)[number]["iconName"] }) {
  const cls = "w-5 h-5 text-[#008A7E] dark:text-[#00E5D1]";
  switch (name) {
    case "compass":
      return <Compass className={cls} />;
    case "layers":
      return <Layers className={cls} />;
    case "code":
      return <Code2 className={cls} />;
    case "rocket":
      return <Rocket className={cls} />;
  }
}

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    if (typeof window !== "undefined") {
      const saved = window.localStorage.getItem("axoin-theme");
      if (saved === "light" || saved === "dark") return saved;
    }
    return "dark";
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Interactive Showcase filter & modal
  const [activeFilter, setActiveFilter] = useState<ShowcaseCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ShowcaseProject | null>(null);

  // Testimonial carousel index
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  // Insights article reader modal
  const [selectedArticle, setSelectedArticle] = useState<InsightArticle | null>(null);

  // Project quote modal
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteService, setQuoteService] = useState("Flagship Platform + AI Agent");

  // Live AI Agent drawer
  const [aiDrawerOpen, setAiDrawerOpen] = useState(false);
  const [queuedPrompt, setQueuedPrompt] = useState<string | null>(null);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<string | null>(null);
  const [newsletterError, setNewsletterError] = useState<string | null>(null);

  // Legal notice quick modal
  const [legalDialog, setLegalDialog] = useState<
    "Privacy Policy" | "Terms of Service" | "99.9% SLA" | null
  >(null);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem("axoin-theme", theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollProgress(Math.min(1, Math.max(0, y / maxScroll)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const openAiWithPrompt = (prompt?: string) => {
    if (prompt) setQueuedPrompt(prompt);
    setAiDrawerOpen(true);
  };

  const openQuoteModal = (serviceName = "Flagship Platform + AI Agent") => {
    setQuoteService(serviceName);
    setQuoteModalOpen(true);
  };

  const filteredProjects =
    activeFilter === "All"
      ? SHOWCASE_PROJECTS
      : SHOWCASE_PROJECTS.filter((p) => p.category === activeFilter);

  const currentTestimonial = TESTIMONIALS[testimonialIdx];

  const handlePrevTestimonial = () => {
    setTestimonialIdx((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNextTestimonial = () => {
    setTestimonialIdx((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterError(null);
    setNewsletterStatus(null);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setNewsletterError("Enter a valid email address.");
      return;
    }
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsletterEmail.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Subscription failed.");
      setNewsletterStatus(data.message);
      setNewsletterEmail("");
    } catch (err: unknown) {
      setNewsletterError(err instanceof Error ? err.message : "Could not subscribe.");
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F8F8] dark:bg-[#070709] text-[#0B1215] dark:text-[#F4F4F6] relative selection:bg-[#00E5D1]/30 selection:text-[#070709] dark:selection:text-white transition-colors duration-200">
      {/* 1. FLOATING GLASS NAVIGATION BAR */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[#F5F8F8]/88 dark:bg-[#070709]/85 backdrop-blur-xl border-b border-[#D5E1E3] dark:border-[#22222C]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10 h-20 flex items-center justify-between gap-6">
          {/* Brand Lockup Left */}
          <a
            href="#hero"
            aria-label="Axoin Assist Home"
            className="whitespace-nowrap shrink-0 focus-visible:rounded-lg"
          >
            <BrandLogo size="md" />
          </a>

          {/* Centered Single-Line Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-7 text-[13px] font-medium text-slate-600 dark:text-zinc-300"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="group relative py-1 whitespace-nowrap shrink-0 hover:text-[#0B1215] dark:hover:text-white transition-colors duration-200"
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 -bottom-0.5 h-[1.5px] w-full origin-left scale-x-0 bg-[#008A7E] dark:bg-[#00E5D1] transition-transform duration-200 ease-out group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* Right Action Cluster: Theme Toggle + Start a Project + Mobile Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="w-10 h-10 rounded-full border border-[#D5E1E3] dark:border-[#22222C] bg-white/85 dark:bg-[#111116]/85 text-[#0B1215] dark:text-zinc-200 hover:border-[#008A7E] dark:hover:border-[#00E5D1] hover:text-[#008A7E] dark:hover:text-[#00E5D1] flex items-center justify-center transition-colors duration-200 cursor-pointer shrink-0"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            <MagneticButton
              variant="outline"
              size="sm"
              onClick={() => openQuoteModal("Flagship Platform + AI Agent")}
              className="hidden sm:inline-flex"
            >
              <span>Start a Project</span>
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="xl:hidden w-10 h-10 rounded-full border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#111116] text-[#0B1215] dark:text-zinc-200 flex items-center justify-center cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-[#D5E1E3] dark:border-[#22222C] bg-white/95 dark:bg-[#0B0B10]/95 backdrop-blur-2xl px-6 py-5 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 text-sm text-slate-700 dark:text-zinc-200 hover:text-[#008A7E] dark:hover:text-[#00E5D1] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="pt-3 border-t border-[#D5E1E3] dark:border-[#22222C]">
              <MagneticButton
                variant="primary"
                className="w-full"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openQuoteModal("Flagship Platform + AI Agent");
                }}
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* 2. HERO SECTION (FULL-VIEWPORT ASYMMETRIC SPLIT + LIVE 3D SCULPTURE) */}
        <section
          id="hero"
          className="relative overflow-hidden bg-architectural-grid border-b border-[#D5E1E3] dark:border-[#22222C]/70"
        >
          {/* Ambient radial glow accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 left-1/4 w-[680px] h-[680px] amber-glow-radial"
          />

          <div className="max-w-[1320px] mx-auto px-6 lg:px-10 pt-10 pb-16 lg:pt-14 lg:pb-24 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
              {/* Left Column: Editorial Headline & Dual CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6 space-y-7"
              >
                <div className="inline-flex items-center gap-3 font-mono text-[11px] sm:text-xs tracking-[0.16em] text-slate-600 dark:text-zinc-300 uppercase">
                  <span
                    aria-hidden="true"
                    className="w-6 h-[2px] bg-[#008A7E] dark:bg-[#00E5D1] shrink-0"
                  />
                  <span>Web Architecture · 3D Motion · Autonomous AI Agents</span>
                </div>

                <h1 className="font-serif text-[2.65rem] sm:text-[3.5rem] lg:text-[4.15rem] leading-[1.06] font-semibold tracking-[-0.015em] text-[#0B1215] dark:text-white max-w-2xl">
                  Engineering{" "}
                  <span className="italic text-electric-glow font-medium">
                    Digital Worlds
                  </span>{" "}
                  &amp;{" "}
                  <span className="italic text-electric-glow font-medium">
                    Intelligent Agents
                  </span>
                </h1>

                <p className="text-base sm:text-[17px] leading-[1.68] text-slate-600 dark:text-zinc-300 max-w-xl">
                  Axoin Assist crafts award-winning 3D interactive websites, bespoke business
                  platforms, and custom autonomous AI agents that automate workflows and convert
                  visitors on autopilot.
                </p>

                {/* Dual CTA Row */}
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <MagneticButton
                    variant="primary"
                    size="lg"
                    onClick={() => openQuoteModal("Flagship Platform + AI Agent")}
                  >
                    <span>Launch Your Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </MagneticButton>

                  <MagneticButton
                    variant="glass"
                    size="lg"
                    onClick={() => openAiWithPrompt()}
                  >
                    <Sparkles className="w-4 h-4 text-[#008A7E] dark:text-[#00E5D1]" />
                    <span>Try Live AI Demo</span>
                  </MagneticButton>
                </div>

                {/* Capability Micro-Bar (unboxed editorial telemetry) */}
                <div className="pt-5 border-t border-[#D5E1E3] dark:border-[#22222C] flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs font-mono text-slate-500 dark:text-zinc-400">
                  <span className="inline-flex items-center gap-1.5 text-[#0B1215] dark:text-zinc-200 whitespace-nowrap">
                    <Zap className="w-3.5 h-3.5 text-[#008A7E] dark:text-[#00E5D1]" />
                    60FPS WebGL &amp; 3D
                  </span>
                  <span aria-hidden="true" className="text-slate-400 dark:text-zinc-600">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#0B1215] dark:text-zinc-200 whitespace-nowrap">
                    <Bot className="w-3.5 h-3.5 text-[#008A7E] dark:text-[#00E5D1]" />
                    Custom LLM Agents
                  </span>
                  <span aria-hidden="true" className="text-slate-400 dark:text-zinc-600">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#0B1215] dark:text-zinc-200 whitespace-nowrap">
                    <Rocket className="w-3.5 h-3.5 text-[#008A7E] dark:text-[#00E5D1]" />
                    99+ Lighthouse Speed
                  </span>
                  <span aria-hidden="true" className="text-slate-400 dark:text-zinc-600">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#0B1215] dark:text-zinc-200 whitespace-nowrap">
                    <Globe className="w-3.5 h-3.5 text-[#008A7E] dark:text-[#00E5D1]" />
                    Worldwide Delivery
                  </span>
                </div>
              </motion.div>

              {/* Right Column: Interactive Three.js 3D "AA" Emblem Centerpiece */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6 relative"
              >
                <HeroSculpture3D theme={theme} />
              </motion.div>
            </div>
          </div>

          {/* Subtle Vertical Scroll Progress Indicator (Far Right Edge on Desktop) */}
          <div
            aria-hidden="true"
            className="hidden 2xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-3 pointer-events-none"
          >
            <span className="font-mono text-[10px] tracking-[0.22em] text-slate-400 dark:text-zinc-500 [writing-mode:vertical-rl]">
              01 / HERO — SCROLL TO EXPLORE
            </span>
            <div className="w-[2px] h-20 bg-[#D5E1E3] dark:bg-[#22222C] rounded-full overflow-hidden">
              <div
                className="w-full bg-[#008A7E] dark:bg-[#00E5D1] transition-all duration-150"
                style={{ height: `${Math.max(12, Math.round(scrollProgress * 100))}%` }}
              />
            </div>
          </div>
        </section>

        {/* 3. CORE CAPABILITIES GRID ("WHAT WE BUILD") */}
        <section
          id="services"
          className="py-24 px-6 lg:px-10 max-w-[1320px] mx-auto"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs tracking-[0.2em] text-[#008A7E] dark:text-[#00E5D1] uppercase">
                What We Build
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.95rem] leading-[1.12] font-semibold text-[#0B1215] dark:text-white">
                Websites &amp; AI Systems Built to Outperform
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right space-y-3">
              <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-zinc-400">
                Every flagship unites sculptural 3D interaction with custom-engineered automation so
                your digital presence sells, qualifies, and scales around the clock.
              </p>
              <a
                href="#tech-stack"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#008A7E] dark:text-[#00E5D1] hover:text-[#006B62] dark:hover:text-[#5CFFF0] transition-colors"
              >
                <span>Explore full stack</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAPABILITIES.map((cap, idx) => (
              <motion.div
                key={cap.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
              >
                <TiltCard
                  className="h-full p-7 flex flex-col justify-between"
                  onClick={() => openQuoteModal(cap.title)}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl border border-[#008A7E]/25 dark:border-[#00E5D1]/30 bg-[#00E5D1]/12 dark:bg-[#00E5D1]/10 flex items-center justify-center">
                        <CapabilityIcon name={cap.iconName} />
                      </div>
                      <span className="font-mono text-xs text-slate-400 dark:text-zinc-500 tabular-nums">
                        {cap.index}
                      </span>
                    </div>

                    <h3 className="mt-6 font-sans text-xl font-semibold text-[#0B1215] dark:text-white group-hover:text-[#008A7E] dark:group-hover:text-[#5CFFF0] transition-colors">
                      {cap.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                      {cap.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#D5E1E3] dark:border-[#22222C] flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-slate-500 dark:text-zinc-400 truncate">
                      {cap.deliverables.join(" · ")}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 dark:text-zinc-500 group-hover:text-[#008A7E] dark:group-hover:text-[#00E5D1] shrink-0 transition-colors" />
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 4. INTERACTIVE LIVE AI AGENT SANDBOX BANNER ("EXPERIENCE AXOIN AI") */}
        <section
          id="ai-agents"
          className="py-10 px-6 lg:px-10 max-w-[1320px] mx-auto"
        >
          <div className="relative rounded-3xl border border-[#008A7E]/40 dark:border-[#00E5D1]/45 bg-white/90 dark:bg-[#111116]/85 backdrop-blur-xl p-7 sm:p-10 lg:p-12 overflow-hidden shadow-[0_14px_48px_rgba(0,145,132,0.08)] dark:shadow-[0_0_60px_rgba(0,229,209,0.08)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 w-[420px] h-[420px] amber-glow-radial"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Info */}
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] text-[#008A7E] dark:text-[#00E5D1] uppercase">
                  <AudioLines className="w-4 h-4" />
                  <span>Experience Axoin AI · Live Interactive Sandbox</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1215] dark:text-white leading-tight">
                  Test-Drive an Axoin AI Agent Right Now
                </h2>
                <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-zinc-300 max-w-xl">
                  See how our custom autonomous agents qualify high-ticket leads, calculate ROI,
                  answer deep technical queries, and book discovery calls in real time—24/7.
                </p>
              </div>

              {/* Right Quick-Prompt Triggers & Primary AI CTA */}
              <div className="lg:col-span-6 flex flex-col items-start lg:items-end gap-5">
                <div className="flex flex-wrap lg:justify-end gap-2.5">
                  {QUICK_AI_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => openAiWithPrompt(prompt)}
                      className="px-4 py-2.5 rounded-xl border border-[#D5E1E3] dark:border-[#2A2A38] bg-[#F5F8F8] dark:bg-[#0A0A0F] hover:border-[#008A7E] dark:hover:border-[#00E5D1] hover:bg-[#E7F6F5] dark:hover:bg-[#0C191A] text-xs sm:text-sm text-[#0B1215] dark:text-zinc-200 hover:text-[#006B62] dark:hover:text-white transition-all duration-200 cursor-pointer whitespace-nowrap"
                    >
                      “{prompt}”
                    </button>
                  ))}
                </div>

                <MagneticButton
                  variant="primary"
                  size="lg"
                  onClick={() => openAiWithPrompt()}
                >
                  <span>Chat With Our AI Agent</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </section>

        {/* 5. INTERACTIVE SHOWCASE / PORTFOLIO ("SELECTED WORK") */}
        <section
          id="showcase"
          className="py-24 px-6 lg:px-10 max-w-[1320px] mx-auto"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-[#008A7E] dark:text-[#00E5D1] uppercase">
                Selected Work
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.95rem] font-semibold text-[#0B1215] dark:text-white">
                Featured Digital Experiences
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {/* Interactive Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter showcase projects"
                className="inline-flex items-center gap-1 p-1 rounded-full bg-white dark:bg-[#111116] border border-[#D5E1E3] dark:border-[#22222C]"
              >
                {FILTER_TABS.map((tab) => {
                  const active = activeFilter === tab;
                  return (
                    <button
                      key={tab}
                      role="tab"
                      aria-selected={active}
                      type="button"
                      onClick={() => setActiveFilter(tab)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 ${
                        active
                          ? "bg-[#00E5D1] text-[#070709] font-semibold"
                          : "text-slate-600 dark:text-zinc-400 hover:text-[#0B1215] dark:hover:text-white"
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveFilter("All");
                  setSelectedProject(SHOWCASE_PROJECTS[0]);
                }}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#008A7E] dark:text-[#00E5D1] hover:text-[#006B62] dark:hover:text-[#5CFFF0] whitespace-nowrap cursor-pointer"
              >
                <span>View full archive</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedProject(project)}
                className="group rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white/90 dark:bg-[#111116]/75 shadow-[0_10px_30px_rgba(11,18,21,0.04)] dark:shadow-none overflow-hidden hover:border-[#008A7E]/55 dark:hover:border-[#00E5D1]/55 transition-all duration-300 cursor-pointer flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#0B0B10]">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D12] via-transparent to-black/25" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-mono">
                    <span className="text-[#00E5D1] font-medium">{project.category}</span>
                    <span className="text-zinc-200">{project.timeline}</span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="font-sans text-lg font-semibold text-[#0B1215] dark:text-white group-hover:text-[#008A7E] dark:group-hover:text-[#5CFFF0] transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-zinc-400">
                      {project.summary}
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-[#D5E1E3] dark:border-[#22222C] flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#0B1215] dark:text-zinc-200 tabular-nums">
                      {project.outcome}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#008A7E] dark:text-[#00E5D1] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* 6. INTERACTIVE 3D & MOTION PLAYGROUND STRIP */}
        <PlaygroundStrip />

        {/* 7. STREAMLINED EXECUTION TIMELINE ("OUR PROCESS") */}
        <section
          id="process"
          className="py-24 px-6 lg:px-10 max-w-[1320px] mx-auto"
        >
          <div className="max-w-2xl mb-14">
            <p className="font-mono text-xs tracking-[0.2em] text-[#008A7E] dark:text-[#00E5D1] uppercase">
              Our Process
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.95rem] font-semibold text-[#0B1215] dark:text-white">
              From Concept to Launch in Record Time
            </h2>
          </div>

          <div className="relative">
            {/* Horizontal glowing progress rail on desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-8 right-8 h-[1px] bg-gradient-to-r from-[#008A7E]/70 via-[#00E5D1]/50 to-[#D5E1E3] dark:from-[#00E5D1]/80 dark:via-[#00E5D1]/45 dark:to-[#22222C]"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {PROCESS_STEPS.map((step, idx) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="relative rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white/85 dark:bg-[#111116]/75 backdrop-blur-xl shadow-[0_10px_30px_rgba(11,18,21,0.04)] dark:shadow-none p-6 flex flex-col justify-between hover:border-[#008A7E]/45 dark:hover:border-[#00E5D1]/45 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-11 h-11 rounded-full bg-[#F5F8F8] dark:bg-[#070709] border border-[#008A7E]/50 dark:border-[#00E5D1]/55 flex items-center justify-center relative z-10">
                        <ProcessIcon name={step.iconName} />
                      </div>
                      <span className="font-serif text-4xl font-semibold text-slate-300 dark:text-zinc-700/80 tabular-nums select-none">
                        {step.number}
                      </span>
                    </div>

                    <div className="font-mono text-[11px] text-[#008A7E] dark:text-[#00E5D1] uppercase tracking-wider">
                      {step.duration}
                    </div>
                    <h3 className="mt-1.5 font-sans text-lg font-semibold text-[#0B1215] dark:text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                      {step.subtitle}
                    </p>
                  </div>

                  <ul className="mt-6 pt-4 border-t border-[#D5E1E3] dark:border-[#22222C] space-y-2">
                    {step.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs text-slate-700 dark:text-zinc-300 font-mono"
                      >
                        <Check className="w-3.5 h-3.5 text-[#008A7E] dark:text-[#00E5D1] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. WHY CHOOSE US & AGENCY METRICS ("THE STUDIO") */}
        <section
          id="studio"
          className="py-24 px-6 lg:px-10 max-w-[1320px] mx-auto border-t border-[#D5E1E3] dark:border-[#22222C]/70"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Manifesto */}
            <div className="lg:col-span-4 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <p className="font-mono text-xs tracking-[0.2em] text-[#008A7E] dark:text-[#00E5D1] uppercase">
                  The Studio
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1215] dark:text-white leading-[1.14]">
                  Where Cinematic Design Meets Autonomous Intelligence
                </h2>
                <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-zinc-400">
                  Most agencies force a trade-off between visual artistry and operational utility.
                  Axoin Assist pairs cinema-grade 3D interaction with custom-engineered AI agents so
                  every pixel commands authority and drives measurable pipeline.
                </p>
              </div>

              <div>
                <MagneticButton
                  variant="outline"
                  onClick={() => openQuoteModal("Flagship Platform + AI Agent")}
                >
                  <span>Discover Our Approach</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
              </div>
            </div>

            {/* Center Atmospheric Dual-Monitor Workstation Visual */}
            <div className="lg:col-span-4 relative rounded-2xl overflow-hidden border border-[#D5E1E3] dark:border-[#22222C] bg-[#0C0C11] min-h-[380px]">
              <img
                src={GENERATED_IMAGES.studioWorkstation}
                alt="Axoin Assist dark studio dual-monitor workstation displaying 3D wireframe mesh and neural network graph"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/85 via-transparent to-[#070709]/30" />
              <div className="absolute top-5 right-4 font-mono text-[10px] tracking-[0.24em] text-zinc-200/85 uppercase [writing-mode:vertical-rl]">
                DESIGN · MOTION · INTELLIGENCE
              </div>
              <div className="absolute bottom-4 left-5 right-5 font-mono text-xs text-zinc-200">
                WebGL Pipeline · Autonomous LLM Architecture
              </div>
            </div>

            {/* Right Stacked Kinetic Counter Stats */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-5">
              <div className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white/85 dark:bg-[#111116]/75 shadow-[0_8px_24px_rgba(11,18,21,0.04)] dark:shadow-none p-6 flex-1 flex flex-col justify-center">
                <div className="font-serif text-4xl sm:text-5xl font-semibold text-[#008A7E] dark:text-[#00E5D1]">
                  <KineticCounter target={120} suffix="+" />
                </div>
                <div className="mt-2 font-sans text-base font-medium text-[#0B1215] dark:text-white">
                  Websites &amp; Agents Shipped
                </div>
                <p className="mt-1 text-xs text-slate-600 dark:text-zinc-400">
                  Production 3D flagships and autonomous AI workflows deployed globally.
                </p>
              </div>

              <div className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white/85 dark:bg-[#111116]/75 shadow-[0_8px_24px_rgba(11,18,21,0.04)] dark:shadow-none p-6 flex-1 flex flex-col justify-center">
                <div className="font-serif text-4xl sm:text-5xl font-semibold text-[#0B1215] dark:text-white">
                  <KineticCounter target={3.4} decimals={1} suffix="x" />
                </div>
                <div className="mt-2 font-sans text-base font-medium text-[#0B1215] dark:text-white">
                  Average Conversion Lift
                </div>
                <p className="mt-1 text-xs text-slate-600 dark:text-zinc-400">
                  Measured across 90-day post-launch enterprise &amp; B2B cohorts.
                </p>
              </div>

              <div className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white/85 dark:bg-[#111116]/75 shadow-[0_8px_24px_rgba(11,18,21,0.04)] dark:shadow-none p-6 flex-1 flex flex-col justify-center">
                <div className="font-serif text-4xl sm:text-5xl font-semibold text-[#008A7E] dark:text-[#00E5D1]">
                  <KineticCounter target={99.9} decimals={1} suffix="%" />
                </div>
                <div className="mt-2 font-sans text-base font-medium text-[#0B1215] dark:text-white">
                  Uptime &amp; 60FPS Motion
                </div>
                <p className="mt-1 text-xs text-slate-600 dark:text-zinc-400">
                  Edge-deployed infrastructure backed by continuous performance SLAs.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ENGAGEMENT & PRICING MODELS */}
        <section
          id="pricing"
          className="py-24 px-6 lg:px-10 max-w-[1320px] mx-auto border-t border-[#D5E1E3] dark:border-[#22222C]/70"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="font-mono text-xs tracking-[0.2em] text-[#008A7E] dark:text-[#00E5D1] uppercase">
                Transparent Engagements
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.95rem] font-semibold text-[#0B1215] dark:text-white">
                Fixed-Milestone Pricing Built for ROI
              </h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-zinc-400 max-w-md">
              Full source-code ownership, zero vendor lock-in, and clear weekly milestones from day
              one.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`rounded-2xl p-7 flex flex-col justify-between transition-colors ${
                  tier.featured
                    ? "border border-[#008A7E]/65 dark:border-[#00E5D1]/65 bg-[#EBF7F6] dark:bg-[#0E1517] shadow-[0_14px_45px_rgba(0,145,132,0.12)] dark:shadow-[0_0_50px_rgba(0,229,209,0.1)]"
                    : "border border-[#D5E1E3] dark:border-[#22222C] bg-white/85 dark:bg-[#111116]/75 shadow-[0_8px_24px_rgba(11,18,21,0.04)] dark:shadow-none"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-xs">
                    <span
                      className={
                        tier.featured
                          ? "text-[#008A7E] dark:text-[#00E5D1] font-semibold"
                          : "text-slate-500 dark:text-zinc-400"
                      }
                    >
                      {tier.featured ? "MOST POPULAR" : "ENGAGEMENT MODEL"}
                    </span>
                    <span className="text-slate-500 dark:text-zinc-400">{tier.timeline}</span>
                  </div>
                  <h3 className="mt-3 font-sans text-xl font-semibold text-[#0B1215] dark:text-white">
                    {tier.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                    {tier.tagline}
                  </p>

                  <div className="mt-6 pb-6 border-b border-[#D5E1E3] dark:border-[#22222C]">
                    <div className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1215] dark:text-white tabular-nums">
                      {tier.priceRange}
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {tier.includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-zinc-300"
                      >
                        <Check className="w-4 h-4 text-[#008A7E] dark:text-[#00E5D1] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <MagneticButton
                    variant={tier.featured ? "primary" : "outline"}
                    className="w-full"
                    onClick={() => openQuoteModal(tier.name)}
                  >
                    <span>{tier.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </MagneticButton>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 9. CLIENT RESULTS & TESTIMONIALS ("CLIENT IMPACT") */}
        <section
          id="testimonials"
          className="py-24 px-6 lg:px-10 max-w-[1320px] mx-auto border-t border-[#D5E1E3] dark:border-[#22222C]/70"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Heading + Controls */}
            <div className="lg:col-span-4 space-y-6">
              <div>
                <p className="font-mono text-xs tracking-[0.2em] text-[#008A7E] dark:text-[#00E5D1] uppercase">
                  Client Impact
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#0B1215] dark:text-white leading-tight">
                  Trusted by Founders &amp; Innovators
                </h2>
                <p className="mt-3 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                  Verified revenue, speed, and automation outcomes from category-defining teams.
                </p>
              </div>

              {/* Magnetic Carousel Navigation Arrows */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrevTestimonial}
                  aria-label="Previous testimonial"
                  className="w-12 h-12 rounded-full border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#111116] hover:border-[#008A7E] dark:hover:border-[#00E5D1] hover:text-[#008A7E] dark:hover:text-[#00E5D1] text-slate-700 dark:text-zinc-300 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNextTestimonial}
                  aria-label="Next testimonial"
                  className="w-12 h-12 rounded-full border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#111116] hover:border-[#008A7E] dark:hover:border-[#00E5D1] hover:text-[#008A7E] dark:hover:text-[#00E5D1] text-slate-700 dark:text-zinc-300 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <span className="ml-2 font-mono text-xs text-slate-500 dark:text-zinc-500 tabular-nums">
                  0{testimonialIdx + 1} / 0{TESTIMONIALS.length}
                </span>
              </div>
            </div>

            {/* Right Glassmorphic Testimonial Card */}
            <div className="lg:col-span-8">
              <div className="rounded-3xl border border-[#D5E1E3] dark:border-[#22222C] bg-white/90 dark:bg-[#111116]/80 backdrop-blur-xl shadow-[0_12px_36px_rgba(11,18,21,0.05)] dark:shadow-none p-8 sm:p-10 relative overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#D5E1E3] dark:border-[#22222C]">
                  <span
                    aria-hidden="true"
                    className="font-serif text-6xl leading-none text-[#008A7E] dark:text-[#00E5D1] select-none"
                  >
                    “
                  </span>
                  <div className="text-right">
                    <div className="font-mono text-sm font-semibold text-[#008A7E] dark:text-[#00E5D1] tabular-nums">
                      {currentTestimonial.metric}
                    </div>
                    <div className="font-mono text-[11px] text-slate-500 dark:text-zinc-400">
                      {currentTestimonial.context}
                    </div>
                  </div>
                </div>

                <blockquote className="mt-6 font-serif text-xl sm:text-2xl text-[#0B1215] dark:text-zinc-100 leading-relaxed">
                  “{currentTestimonial.quote}”
                </blockquote>

                <div className="mt-8 pt-6 border-t border-[#D5E1E3] dark:border-[#22222C] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-sm font-semibold text-[#0B1215] dark:text-white">
                      {currentTestimonial.author}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-zinc-400">
                      {currentTestimonial.role} · {currentTestimonial.company}
                    </div>
                  </div>

                  <div
                    aria-label={`${currentTestimonial.rating} out of 5 stars`}
                    className="flex items-center gap-1"
                  >
                    {Array.from({ length: currentTestimonial.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#00B8A8] text-[#00B8A8] dark:fill-[#00E5D1] dark:text-[#00E5D1]"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 10. GLOBAL REACH & TECH STACK ("BUILT FOR SCALE") */}
        <section
          id="tech-stack"
          className="py-24 px-6 lg:px-10 max-w-[1320px] mx-auto border-t border-[#D5E1E3] dark:border-[#22222C]/70"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & 2-Column Tech Checklist */}
            <div className="lg:col-span-6 space-y-7">
              <div>
                <p className="font-mono text-xs tracking-[0.2em] text-[#008A7E] dark:text-[#00E5D1] uppercase">
                  Built For Scale
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-[#0B1215] dark:text-white leading-tight">
                  Serving Ambitious Brands Worldwide
                </h2>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-zinc-400">
                  Seamless async engineering across San Francisco, New York, London, Dubai, and
                  Tokyo—delivering production WebGL and autonomous AI stacks with zero timezone
                  friction.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {TECH_STACK_ITEMS.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-[#D5E1E3] dark:border-[#22222C] bg-white/80 dark:bg-[#111116]/65 p-4"
                  >
                    <div className="flex items-center gap-2 text-sm font-medium text-[#0B1215] dark:text-white">
                      <Check className="w-4 h-4 text-[#008A7E] dark:text-[#00E5D1] shrink-0" />
                      <span>{item.title}</span>
                    </div>
                    <p className="mt-1.5 pl-6 text-xs text-slate-600 dark:text-zinc-400">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <MagneticButton
                  variant="primary"
                  size="lg"
                  onClick={() => openQuoteModal("Enterprise Digital Platform")}
                >
                  <span>Book a Strategy Call</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
              </div>
            </div>

            {/* Right Interactive 3D Dotted World Network Visualization */}
            <div className="lg:col-span-6">
              <GlobalNetworkGlobe theme={theme} />
            </div>
          </div>
        </section>

        {/* 11. INSIGHTS & RESOURCES ("LATEST INSIGHTS") */}
        <section
          id="insights"
          className="py-24 px-6 lg:px-10 max-w-[1320px] mx-auto border-t border-[#D5E1E3] dark:border-[#22222C]/70"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-[#008A7E] dark:text-[#00E5D1] uppercase">
                Latest Insights
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#0B1215] dark:text-white">
                Guides on Web, 3D &amp; AI
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setSelectedArticle(INSIGHTS_ARTICLES[0])}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#008A7E] dark:text-[#00E5D1] hover:text-[#006B62] dark:hover:text-[#5CFFF0] cursor-pointer self-start sm:self-auto"
            >
              <span>Read all insights</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INSIGHTS_ARTICLES.map((article) => (
              <article
                key={article.id}
                onClick={() => setSelectedArticle(article)}
                className="group rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white/90 dark:bg-[#111116]/75 shadow-[0_8px_24px_rgba(11,18,21,0.04)] dark:shadow-none overflow-hidden hover:border-[#008A7E]/50 dark:hover:border-[#00E5D1]/50 transition-all duration-300 cursor-pointer flex flex-col"
              >
                <InsightVisual type={article.visualType} />

                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[11px] text-slate-500 dark:text-zinc-400">
                      <span className="text-[#008A7E] dark:text-[#00E5D1]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-xl font-semibold text-[#0B1215] dark:text-white leading-snug group-hover:text-[#008A7E] dark:group-hover:text-[#5CFFF0] transition-colors">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#D5E1E3] dark:border-[#22222C] flex items-center justify-between text-xs font-medium text-slate-700 dark:text-zinc-300 group-hover:text-[#008A7E] dark:group-hover:text-[#00E5D1] transition-colors">
                    <span>Read full guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 12. HIGH-IMPACT CLOSING CTA BANNER */}
        <section className="py-16 px-6 lg:px-10 max-w-[1320px] mx-auto">
          <div className="rounded-3xl border border-[#D5E1E3] dark:border-[#22222C] bg-white/95 dark:bg-[#111116]/85 shadow-[0_16px_48px_rgba(11,18,21,0.06)] dark:shadow-none overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Obsidian Glass Corridor with Vertical Neon-Turquoise Beam */}
            <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-[420px] bg-[#09090D]">
              <img
                src={GENERATED_IMAGES.closingCorridor}
                alt="Dark obsidian architectural corridor illuminated by a vertical glowing turquoise neon light beam"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/85 via-black/25 to-transparent" />
              <div className="absolute bottom-7 left-7 right-7">
                <p className="font-mono text-[11px] tracking-[0.26em] text-[#00E5D1] uppercase">
                  Axoin Assist Studio
                </p>
                <div className="mt-1.5 font-sans text-2xl sm:text-3xl font-bold tracking-tight text-white uppercase">
                  Beyond Ordinary Websites
                </div>
              </div>
            </div>

            {/* Right Closing Conversion Panel */}
            <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-center space-y-6">
              <div>
                <p className="font-mono text-xs tracking-[0.2em] text-[#008A7E] dark:text-[#00E5D1] uppercase">
                  Ready to Stand Out?
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-[#0B1215] dark:text-white leading-tight">
                  Let’s Build Your Next Digital Flagship
                </h2>
                <p className="mt-3 text-sm sm:text-[15px] text-slate-600 dark:text-zinc-300 leading-relaxed max-w-xl">
                  Partner directly with senior 3D engineers, motion directors, and AI architects to
                  ship a category-leading platform that converts visitors automatically.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                {[
                  "Bespoke 3D & Motion",
                  "Custom-Trained AI",
                  "Conversion Engineered",
                  "Full Source Ownership",
                ].map((guarantee) => (
                  <div
                    key={guarantee}
                    className="flex items-center gap-2.5 text-sm text-[#0B1215] dark:text-zinc-200"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#008A7E] dark:text-[#00E5D1] shrink-0" />
                    <span>{guarantee}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <MagneticButton
                  variant="primary"
                  size="lg"
                  onClick={() => openQuoteModal("Flagship Platform + AI Agent")}
                >
                  <span>Get a Custom Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
                <button
                  type="button"
                  onClick={() => openAiWithPrompt("Estimate my 3D website")}
                  className="text-sm font-medium text-slate-700 dark:text-zinc-300 hover:text-[#008A7E] dark:hover:text-[#00E5D1] transition-colors cursor-pointer"
                >
                  Or get an instant AI estimate →
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 13. FOOTER */}
      <footer className="mt-16 border-t border-[#D5E1E3] dark:border-[#22222C] bg-[#ECF2F3] dark:bg-[#060608] transition-colors">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Brand & Socials */}
            <div className="lg:col-span-4 space-y-5">
              <BrandLogo size="md" />
              <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed max-w-xs">
                Engineering 3D web experiences &amp; autonomous AI agents for ambitious founders and
                enterprise brands worldwide.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1 font-mono text-xs text-slate-600 dark:text-zinc-400">
                {[
                  { label: "X / Twitter", href: "#hero" },
                  { label: "LinkedIn", href: "#hero" },
                  { label: "GitHub", href: "#tech-stack" },
                  { label: "Dribbble", href: "#showcase" },
                  { label: "Instagram", href: "#studio" },
                ].map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.href}
                    className="hover:text-[#008A7E] dark:hover:text-[#00E5D1] transition-colors"
                  >
                    {soc.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Center 2-Column Quick Links */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-8">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#0B1215] dark:text-zinc-300 mb-4">
                  Capabilities
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-600 dark:text-zinc-400">
                  <li>
                    <a
                      href="#services"
                      className="hover:text-[#0B1215] dark:hover:text-white transition-colors"
                    >
                      3D &amp; WebGL Sites
                    </a>
                  </li>
                  <li>
                    <a
                      href="#motion-playground"
                      className="hover:text-[#0B1215] dark:hover:text-white transition-colors"
                    >
                      Parallax &amp; Motion
                    </a>
                  </li>
                  <li>
                    <a
                      href="#ai-agents"
                      className="hover:text-[#0B1215] dark:hover:text-white transition-colors"
                    >
                      Autonomous AI Agents
                    </a>
                  </li>
                  <li>
                    <a
                      href="#tech-stack"
                      className="hover:text-[#0B1215] dark:hover:text-white transition-colors"
                    >
                      Enterprise SaaS
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#0B1215] dark:text-zinc-300 mb-4">
                  Studio
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-600 dark:text-zinc-400">
                  <li>
                    <a
                      href="#showcase"
                      className="hover:text-[#0B1215] dark:hover:text-white transition-colors"
                    >
                      Selected Work
                    </a>
                  </li>
                  <li>
                    <a
                      href="#process"
                      className="hover:text-[#0B1215] dark:hover:text-white transition-colors"
                    >
                      Our Process
                    </a>
                  </li>
                  <li>
                    <a
                      href="#pricing"
                      className="hover:text-[#0B1215] dark:hover:text-white transition-colors"
                    >
                      Pricing Models
                    </a>
                  </li>
                  <li>
                    <a
                      href="#insights"
                      className="hover:text-[#0B1215] dark:hover:text-white transition-colors"
                    >
                      Insights &amp; Guides
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Newsletter & Accepted Billing */}
            <div className="lg:col-span-4 space-y-5">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#0B1215] dark:text-zinc-300">
                  Get Weekly AI &amp; Web Trends
                </h3>
                <p className="mt-2 text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                  One concise engineering breakdown every Tuesday on 3D performance and autonomous AI
                  agents.
                </p>
              </div>

              <form onSubmit={handleNewsletterSubmit} className="flex items-center gap-2">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="founder@company.com"
                  aria-label="Email address for weekly AI and Web trends"
                  className="flex-1 min-w-0 rounded-xl bg-white dark:bg-[#111116] border border-[#D5E1E3] dark:border-[#22222C] focus:border-[#008A7E] dark:focus:border-[#00E5D1] px-3.5 py-2.5 text-sm text-[#0B1215] dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-500 outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-[#00E5D1] hover:bg-[#26F7E5] text-[#070709] text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  Subscribe
                </button>
              </form>

              {newsletterStatus && (
                <p className="text-xs text-[#008A7E] dark:text-[#5CFFF0] font-mono">
                  {newsletterStatus}
                </p>
              )}
              {newsletterError && (
                <p className="text-xs text-amber-600 dark:text-amber-400 font-mono">
                  {newsletterError}
                </p>
              )}

              <div className="pt-2 border-t border-[#D5E1E3] dark:border-[#22222C] flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-slate-500 dark:text-zinc-500">
                <span>Accepted billing:</span>
                <span className="text-slate-700 dark:text-zinc-300">Stripe</span>
                <span aria-hidden="true">·</span>
                <span className="text-slate-700 dark:text-zinc-300">Visa</span>
                <span aria-hidden="true">·</span>
                <span className="text-slate-700 dark:text-zinc-300">Mastercard</span>
                <span aria-hidden="true">·</span>
                <span className="text-slate-700 dark:text-zinc-300">Apple Pay</span>
              </div>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="mt-14 pt-6 border-t border-[#D5E1E3] dark:border-[#22222C] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-zinc-500">
            <div>© 2026 Axoin Assist. All rights reserved.</div>
            <div className="flex items-center gap-6">
              {(["Privacy Policy", "Terms of Service", "99.9% SLA"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setLegalDialog(item)}
                  className="hover:text-[#0B1215] dark:hover:text-zinc-200 transition-colors cursor-pointer"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* FLOATING INTERACTIVE AXOIN AI CHAT BUBBLE & LIVE DRAWER */}
      <AiAgentDrawer
        isOpen={aiDrawerOpen}
        onOpen={() => setAiDrawerOpen(true)}
        onClose={() => setAiDrawerOpen(false)}
        queuedPrompt={queuedPrompt}
        onConsumeQueuedPrompt={() => setQueuedPrompt(null)}
        onBookCall={(ctx) => openQuoteModal(ctx ? "Flagship Platform + AI Agent" : undefined)}
      />

      {/* INTERACTIVE MODALS */}
      <ProjectQuoteModal
        isOpen={quoteModalOpen}
        initialService={quoteService}
        onClose={() => setQuoteModalOpen(false)}
      />

      <ShowcaseModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestSimilar={(svc) => openQuoteModal(svc)}
      />

      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onAskAi={(prompt) => openAiWithPrompt(prompt)}
      />

      {/* Legal Policy Modal */}
      {legalDialog && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={legalDialog}
          onClick={() => setLegalDialog(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 dark:bg-black/80 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] p-6 sm:p-8 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl font-semibold text-[#0B1215] dark:text-white">
                {legalDialog}
              </h3>
              <button
                type="button"
                onClick={() => setLegalDialog(null)}
                aria-label="Close legal notice"
                className="w-9 h-9 rounded-full border border-[#D5E1E3] dark:border-[#22222C] text-slate-500 dark:text-zinc-400 hover:text-[#0B1215] dark:hover:text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
              {legalDialog === "Privacy Policy" &&
                "Axoin Assist respects client confidentiality. All project briefs, AI agent training corpora, and telemetry remain strictly isolated within dedicated single-tenant environments and are never shared or resold."}
              {legalDialog === "Terms of Service" &&
                "All custom source code, 3D shaders, design systems, and fine-tuned agent workflows become 100% client-owned intellectual property upon final milestone completion."}
              {legalDialog === "99.9% SLA" &&
                "Managed Axoin Assist flagship platforms and autonomous AI agent deployments include continuous edge uptime monitoring, automated failover, and 24/7 response guarantees backed by a 99.9% uptime commitment."}
            </p>
            <div className="pt-2 flex justify-end">
              <MagneticButton size="sm" onClick={() => setLegalDialog(null)}>
                Understood
              </MagneticButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
