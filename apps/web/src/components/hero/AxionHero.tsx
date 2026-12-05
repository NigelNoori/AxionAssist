"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowDown, ArrowRight, Bot, Boxes, LineChart, Sparkles, Zap } from "lucide-react";
import { OculonMark } from "@/components/brand/OculonLogo";
import { MagneticButton } from "@/components/marketing/MagneticButton";
import { useMarketing } from "@/components/site/MarketingShell";
import { useTheme } from "@/components/theme/ThemeProvider";
import type { AxionSceneHandle } from "./axionScene";

/* ------------------------------------------------------------------ */
/* Chapter content                                                     */
/* ------------------------------------------------------------------ */

const CHAPTERS = [
  {
    key: "build",
    index: "01",
    kicker: "Build",
    title: "A website that brings in customers.",
    body: "Fast, mobile-friendly and built to show up when people in Calgary search for what you do. Live in 2–3 weeks.",
    tags: ["Mobile-first", "Local SEO", "Online booking"],
    icon: Boxes,
    range: [0.14, 0.2, 0.36, 0.42] as const,
  },
  {
    key: "automate",
    index: "02",
    kicker: "Answer",
    title: "Never miss a call, text or chat.",
    body: "Your AI assistant answers questions, texts back missed callers and books appointments — day and night, while you work.",
    tags: ["Website chat", "Phone & text", "Bookings"],
    icon: Bot,
    range: [0.42, 0.48, 0.62, 0.68] as const,
  },
  {
    key: "grow",
    index: "03",
    kicker: "Grow",
    title: "More 5-star reviews. More repeat customers.",
    body: "Automatic Google review requests, reply drafts and simple local marketing — all tracked in one easy dashboard.",
    tags: ["Google reviews", "Local SEO", "Simple reports"],
    icon: LineChart,
    range: [0.68, 0.74, 0.86, 0.91] as const,
  },
];

const AGENT_LOG = [
  "☎  9:47 pm · missed call (403) 555-0142",
  "  ↳ texted back in 6 seconds",
  "  ↳ customer: “Furnace stopped working”",
  "  ↳ booked: tomorrow 8:00 am",
  "  ↳ owner notified by text",
  "✓ new customer saved · no call missed",
];

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function useChapterStyle(progress: MotionValue<number>, range: readonly [number, number, number, number]) {
  const opacity = useTransform(progress, [...range], [0, 1, 1, 0]);
  const y = useTransform(progress, [...range], [60, 0, 0, -60]);
  const blur = useTransform(progress, [...range], [8, 0, 0, 8]);
  const filter = useTransform(blur, (b) => `blur(${b}px)`);
  return { opacity, y, filter };
}

function Chapter({ chapter, progress, align }: { chapter: (typeof CHAPTERS)[number]; progress: MotionValue<number>; align: "left" | "right" }) {
  const style = useChapterStyle(progress, chapter.range);
  const Icon = chapter.icon;
  const logCount = useTransform(progress, [chapter.range[1], chapter.range[2]], [0, AGENT_LOG.length]);
  const [visibleLines, setVisibleLines] = useState(0);
  useMotionValueEvent(logCount, "change", (v) => setVisibleLines(Math.round(v)));

  return (
    <motion.div
      style={style}
      className={`pointer-events-none absolute inset-x-0 bottom-24 md:bottom-auto md:top-1/2 md:-translate-y-1/2 px-4 sm:px-6 lg:px-10 flex ${
        align === "left" ? "justify-start" : "justify-end"
      }`}
    >
      <div className="ltr-row max-w-[1320px] w-full mx-auto flex" style={{ justifyContent: align === "left" ? "flex-start" : "flex-end" }}>
        <div className="w-full md:max-w-md rounded-3xl border border-[#D5E1E3]/80 dark:border-[#22222C] bg-white/70 dark:bg-[#0B0B10]/60 backdrop-blur-xl p-6 sm:p-8 shadow-[0_20px_60px_rgba(11,18,21,0.08)] dark:shadow-[0_0_60px_rgba(0,229,209,0.06)]">
          <div className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase text-[#007A70] dark:text-[#00E5D1]">
            <span className="w-9 h-9 rounded-xl border border-[#008A7E]/30 dark:border-[#00E5D1]/30 bg-[#00E5D1]/10 flex items-center justify-center">
              <Icon className="w-4 h-4" />
            </span>
            <span>
              {chapter.index} / {chapter.kicker}
            </span>
          </div>
          <h2 className="mt-4 md:mt-5 font-heading text-2xl sm:text-4xl font-semibold leading-[1.08] text-[#0B1215] dark:text-white">
            {chapter.title}
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-zinc-300">{chapter.body}</p>

          {/* Terminal log: kept exactly as designed in every language — left-to-right, never translated. */}
          {chapter.key === "automate" && (
            <div translate="no" dir="ltr" lang="en" className="hidden sm:block mt-5 rounded-2xl bg-[#070709] border border-[#22222C] p-4 font-mono text-[12px] leading-[1.7] text-[#B8FFF8] min-h-[150px] text-left">
              {AGENT_LOG.slice(0, visibleLines).map((line) => (
                <div key={line} className={line.startsWith("✓") ? "text-[#00E5D1]" : ""}>
                  {line}
                </div>
              ))}
              <span className="inline-block w-2 h-4 bg-[#00E5D1] align-middle animate-pulse" />
            </div>
          )}

          <div className="mt-5 flex flex-wrap gap-2">
            {chapter.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 rounded-full border border-[#D5E1E3] dark:border-[#2A2A38] bg-[#F5F8F8]/80 dark:bg-[#111116]/80 font-mono text-[11px] text-slate-700 dark:text-zinc-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/** Giant outlined words that slide past at a different depth (parallax). */
function DepthWord({ word, progress, range, from, to }: { word: string; progress: MotionValue<number>; range: [number, number]; from: string; to: string }) {
  const x = useTransform(progress, range, [from, to]);
  const opacity = useTransform(progress, [range[0], range[0] + 0.05, range[1] - 0.05, range[1]], [0, 1, 1, 0]);
  return (
    <motion.div
      aria-hidden="true"
      style={{ x, opacity, WebkitTextStroke: "1px currentColor" }}
      className="absolute top-1/2 -translate-y-1/2 start-0 whitespace-nowrap font-heading font-bold uppercase leading-none text-[22vw] tracking-[-0.04em] text-transparent [color:rgba(0,138,126,0.16)] dark:[color:rgba(0,229,209,0.2)] select-none"
    >
      <span className="text-transparent" style={{ WebkitTextStroke: "1.5px currentColor" }}>
        {word}
      </span>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export function AxionHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<AxionSceneHandle | null>(null);
  const [webgl, setWebgl] = useState<"pending" | "on" | "off">("pending");
  const reduceMotion = useReducedMotion();
  const { theme } = useTheme();
  const { openQuote, openAi } = useMarketing();

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  // Intro copy fades and lifts away as the story starts
  const introOpacity = useTransform(progress, [0, 0.1, 0.15], [1, 1, 0]);
  const introY = useTransform(progress, [0, 0.15], [0, -90]);
  const introScale = useTransform(progress, [0, 0.15], [1, 0.96]);
  const cueOpacity = useTransform(progress, [0, 0.05], [1, 0]);

  // Finale CTA
  const finaleOpacity = useTransform(progress, [0.9, 0.96], [0, 1]);
  const finaleY = useTransform(progress, [0.9, 1], [50, 0]);
  const finalePointer = useTransform(finaleOpacity, (o) => (o > 0.5 ? "auto" : "none"));

  // Background glow follows the story
  const glowScale = useTransform(progress, [0, 0.5, 1], [1, 1.6, 1.1]);
  const glowX = useTransform(progress, [0, 0.3, 0.6, 1], ["-10%", "15%", "-15%", "0%"]);
  const gridY = useTransform(progress, [0, 1], ["0%", "-30%"]);

  // Chapter rail
  const railHeight = useTransform(progress, [0, 1], ["0%", "100%"]);

  // Fallback (no WebGL): animate the SVG mark with scroll
  const fbRotate = useTransform(progress, [0, 0.5, 1], [0, 180, 360]);
  const fbScale = useTransform(progress, [0, 0.4, 0.9, 1], [1, 1.25, 0.9, 1]);
  // Keep the fallback mark clear of the copy: beside the headline, then away
  // from whichever side each chapter card is on, then above the final CTA.
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const fbX = useTransform(
    progress,
    [0, 0.1, 0.2, 0.38, 0.46, 0.62, 0.7, 0.86, 0.92, 1],
    wide ? ["24vw", "24vw", "20vw", "20vw", "-20vw", "-20vw", "20vw", "20vw", "0vw", "0vw"] : ["0vw", "0vw", "0vw", "0vw", "0vw", "0vw", "0vw", "0vw", "0vw", "0vw"],
  );
  const fbY = useTransform(progress, [0, 0.9, 1], wide ? ["0vh", "0vh", "-16vh"] : ["-22vh", "-22vh", "-26vh"]);

  // Mount the Three.js scene lazily (keeps three out of the first JS chunk)
  useEffect(() => {
    let disposed = false;
    let handle: AxionSceneHandle | null = null;
    let io: IntersectionObserver | null = null;
    const start = async () => {
      const mod = await import("./axionScene");
      if (disposed || !canvasRef.current) return;
      const support = mod.detectWebGL();
      // No GPU (software rendering) — the animated SVG logo is smoother and much lighter.
      if (!support.ok || support.software) {
        setWebgl("off");
        return;
      }
      try {
        const isSmall = window.matchMedia("(max-width: 768px)").matches;
        handle = mod.createAxionScene(canvasRef.current, {
          theme: document.documentElement.classList.contains("dark") ? "dark" : "light",
          lowPower: support.software || isSmall,
        });
        sceneRef.current = handle;
        handle.setProgress(scrollYProgress.get());
        setWebgl("on");
        // Pause rendering when the hero is off-screen
        io = new IntersectionObserver(([entry]) => handle?.setActive(entry.isIntersecting), { threshold: 0 });
        if (sectionRef.current) io.observe(sectionRef.current);
      } catch {
        setWebgl("off");
      }
    };
    // Let the page paint and become interactive first, then build the 3D scene.
    const hasIdle = typeof window.requestIdleCallback === "function";
    const idle = hasIdle ? window.requestIdleCallback(() => void start(), { timeout: 1200 }) : window.setTimeout(() => void start(), 300);
    return () => {
      disposed = true;
      if (hasIdle) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      io?.disconnect();
      handle?.dispose();
      sceneRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    sceneRef.current?.setTheme(theme);
  }, [theme, webgl]);

  useMotionValueEvent(scrollYProgress, "change", (v) => sceneRef.current?.setProgress(v));

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -((e.clientY / window.innerHeight) * 2 - 1);
      sceneRef.current?.setPointer(x, y);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  /* Reduced motion: no pinned scroll story, just a calm static hero. */
  if (reduceMotion) {
    return (
      <section id="hero" className="relative overflow-hidden bg-architectural-grid border-b border-[#D5E1E3] dark:border-[#22222C]/70">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10 py-24 grid lg:grid-cols-2 gap-12 items-center">
          <HeroIntro onQuote={() => openQuote()} onAi={() => openAi()} />
          <div className="flex justify-center">
            <OculonMark size={150} />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} id="hero" aria-label="Oculon Studio introduction" className="relative h-[420vh] md:h-[460vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden border-b border-[#D5E1E3] dark:border-[#22222C]/70">
        {/* Layer 0 — parallax grid + glow (slowest) */}
        <motion.div aria-hidden="true" style={{ y: gridY }} className="absolute inset-0 -bottom-1/3 bg-architectural-grid" />
        <motion.div
          aria-hidden="true"
          style={{ scale: glowScale, x: glowX }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] amber-glow-radial"
        />

        {/* Layer 1 — giant depth words */}
        <div className="absolute inset-0 overflow-hidden">
          <DepthWord word="Build" progress={progress} range={[0.12, 0.44]} from="40%" to="-60%" />
          <DepthWord word="Answer" progress={progress} range={[0.4, 0.7]} from="30%" to="-90%" />
          <DepthWord word="Grow" progress={progress} range={[0.66, 0.93]} from="50%" to="-40%" />
        </div>

        {/* Layer 2 — the 3D logo */}
        <div ref={canvasRef} aria-hidden="true" className="absolute inset-0" />
        {webgl === "off" && (
          <motion.div
            aria-hidden="true"
            style={{ x: fbX, y: fbY }}
            className="absolute inset-0 flex items-center justify-center [perspective:1200px]"
          >
            <motion.div style={{ rotateY: fbRotate, scale: fbScale }}>
              <OculonMark size={wide ? 200 : 120} className="drop-shadow-[0_0_40px_rgba(0,229,209,0.35)]" />
            </motion.div>
          </motion.div>
        )}
        <div aria-hidden="true" className="absolute inset-0 noise-overlay pointer-events-none" />

        {/* Layer 3 — intro copy (fastest) */}
        <motion.div style={{ opacity: introOpacity, y: introY, scale: introScale }} className="absolute inset-0 flex items-end pb-10 md:pb-0 md:items-center">
          <div className="ltr-row max-w-[1320px] w-full mx-auto px-6 lg:px-10">
            <div className="max-w-2xl lg:max-w-[46%]">
              <HeroIntro onQuote={() => openQuote()} onAi={() => openAi()} />
            </div>
          </div>
        </motion.div>

        {/* Layer 3 — chapters */}
        <Chapter chapter={CHAPTERS[0]} progress={progress} align="left" />
        <Chapter chapter={CHAPTERS[1]} progress={progress} align="right" />
        <Chapter chapter={CHAPTERS[2]} progress={progress} align="left" />

        {/* Layer 3 — finale */}
        <motion.div
          style={{ opacity: finaleOpacity, y: finaleY, pointerEvents: finalePointer }}
          className="absolute inset-x-0 bottom-[9vh] px-6 text-center"
        >
          <p className="font-mono text-xs tracking-[0.24em] uppercase text-[#007A70] dark:text-[#00E5D1]">Local · Simple · No long contracts</p>
          <h2 className="mt-3 font-heading text-4xl sm:text-6xl font-semibold tracking-[-0.03em] text-[#0B1215] dark:text-white">
            Let’s grow your <span className="text-axion-gradient">business</span>.
          </h2>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton variant="primary" size="lg" onClick={() => (window.location.href = "/book")}>
              Book a Free Call <ArrowRight className="w-4 h-4" />
            </MagneticButton>
            <MagneticButton variant="glass" size="lg" onClick={() => (window.location.href = "/pricing")}>
              <Sparkles className="w-4 h-4 text-[#007A70] dark:text-[#00E5D1]" /> See pricing
            </MagneticButton>
          </div>
        </motion.div>

        {/* Chapter rail (desktop) */}
        <div aria-hidden="true" className="hidden lg:flex absolute end-8 top-1/2 -translate-y-1/2 flex-col items-center gap-3">
          <span className="font-mono text-[10px] tracking-[0.22em] text-slate-400 dark:text-zinc-500 [writing-mode:vertical-rl]">
            BUILD · ANSWER · GROW
          </span>
          <div className="w-[2px] h-28 bg-[#D5E1E3] dark:bg-[#22222C] rounded-full overflow-hidden">
            <motion.div style={{ height: railHeight }} className="w-full bg-[#008A7E] dark:bg-[#00E5D1]" />
          </div>
        </div>

        {/* Scroll cue */}
        <motion.div
          style={{ opacity: cueOpacity }}
          aria-hidden="true"
          className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 font-mono text-[10px] tracking-[0.24em] text-slate-500 dark:text-zinc-400"
        >
          SCROLL TO EXPLORE
          <ArrowDown className="w-4 h-4 animate-bounce text-[#007A70] dark:text-[#00E5D1]" />
        </motion.div>
      </div>
    </section>
  );
}

function HeroIntro({ onQuote, onAi }: { onQuote: () => void; onAi: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-5 sm:space-y-7"
    >
      <div className="hidden sm:inline-flex items-center gap-3 font-mono text-[11px] sm:text-xs tracking-[0.16em] text-slate-600 dark:text-zinc-300 uppercase">
        <span aria-hidden="true" className="w-6 h-[2px] bg-[#008A7E] dark:bg-[#00E5D1]" />
        Vision in Motion. Intelligence at Work.
      </div>
      <h1 className="font-heading text-[2.35rem] sm:text-[3.6rem] lg:text-[4.4rem] leading-[1.02] font-semibold tracking-[-0.035em] text-[#0B1215] dark:text-white">
        Websites &amp; AI assistants for <span className="text-axion-gradient">Calgary small businesses</span>.
      </h1>
      <p className="text-[15px] sm:text-[17px] leading-[1.6] sm:leading-[1.68] text-slate-600 dark:text-zinc-300 max-w-xl">
        We build your website and set up AI that answers calls, texts and chats, books appointments and gets you more Google reviews — so you can focus on the work.
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <MagneticButton variant="primary" size="lg" onClick={onQuote}>
          Get a Free Quote <ArrowRight className="w-4 h-4" />
        </MagneticButton>
        <MagneticButton variant="glass" size="lg" onClick={onAi}>
          <Sparkles className="w-4 h-4 text-[#007A70] dark:text-[#00E5D1]" /> Try Our AI Assistant
        </MagneticButton>
      </div>
      <div className="hidden sm:flex pt-5 border-t border-[#D5E1E3] dark:border-[#22222C] flex-wrap gap-x-5 gap-y-2 text-xs font-mono text-[#0B1215] dark:text-zinc-200">
        <span className="inline-flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-[#007A70] dark:text-[#00E5D1]" />Live in 2–3 weeks</span>
        <span className="inline-flex items-center gap-1.5"><Bot className="w-3.5 h-3.5 text-[#007A70] dark:text-[#00E5D1]" />Answers 24/7</span>
        <span className="inline-flex items-center gap-1.5"><LineChart className="w-3.5 h-3.5 text-[#007A70] dark:text-[#00E5D1]" />Encrypted &amp; backed up</span>
      </div>
    </motion.div>
  );
}
