"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowRight, Bot, CheckCircle2, GitPullRequest, MessageSquare, Sparkles, TrendingUp } from "lucide-react";
import { OculonMark } from "@/components/brand/OculonLogo";

const BARS = [38, 52, 44, 68, 59, 81, 74, 92, 86, 97, 88, 100];

/**
 * A 3D dashboard mock that tilts up from the floor as it scrolls into view,
 * with floating cards moving on separate parallax depths.
 */
export function PlatformPreview({ showDemo = true }: { showDemo?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 22 });
  const rotateX = useTransform(p, [0, 1], [42, 0]);
  const scale = useTransform(p, [0, 1], [0.86, 1]);
  const y = useTransform(p, [0, 1], [80, 0]);
  const cardA = useTransform(p, [0, 1], [180, 0]);
  const cardB = useTransform(p, [0, 1], [260, 0]);
  const cardC = useTransform(p, [0, 1], [-120, 0]);

  return (
    <section ref={ref} id="platform" className="relative py-24 px-6 lg:px-10 overflow-hidden border-t border-[#D5E1E3] dark:border-[#22222C]/70">
      <div className="max-w-[1320px] mx-auto">
        <div className="max-w-2xl mx-auto text-center">
          <p className="font-mono text-xs tracking-[0.2em] text-[#007A70] dark:text-[#00E5D1] uppercase">Your dashboard</p>
          <h2 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-[2.95rem] font-semibold leading-[1.1] text-[#0B1215] dark:text-white">
            See every call, chat, lead and review in one place
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-zinc-400">
            Every client gets a simple dashboard: read conversations, see new leads and bookings, reply to reviews, and track your website project — from your phone or computer.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/pricing" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#00E5D1] text-[#070709] text-sm font-semibold hover:bg-[#26F7E5] transition-colors">
              See pricing <ArrowRight className="w-4 h-4" />
            </Link>
            {showDemo ? (
              <Link href="/dashboard" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#D5E1E3] dark:border-[#22222C] text-sm font-medium hover:border-[#00E5D1] transition-colors">
                View demo dashboard
              </Link>
            ) : (
              <Link href="/book" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#D5E1E3] dark:border-[#22222C] text-sm font-medium hover:border-[#00E5D1] transition-colors">
                See it on a free call
              </Link>
            )}
          </div>
        </div>

        <div className="relative mt-16 [perspective:1600px]">
          <motion.div
            style={reduce ? undefined : { rotateX, scale, y, transformOrigin: "50% 100%" }}
            className="relative mx-auto max-w-5xl rounded-[28px] border border-[#D5E1E3] dark:border-[#22222C] bg-white/90 dark:bg-[#0B0B10]/90 backdrop-blur-xl shadow-[0_40px_120px_rgba(11,18,21,0.12)] dark:shadow-[0_40px_140px_rgba(0,229,209,0.12)] overflow-hidden"
          >
            {/* window chrome */}
            <div className="flex items-center gap-2 px-5 h-11 border-b border-[#D5E1E3] dark:border-[#22222C]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
              <span className="ms-4 font-mono text-[11px] text-slate-600 dark:text-zinc-500">oculonstudio.com/dashboard</span>
            </div>
            <div className="grid grid-cols-12 min-h-[420px]">
              <aside className="hidden md:flex col-span-3 flex-col gap-1 p-4 border-e border-[#D5E1E3] dark:border-[#22222C] text-[13px]">
                <div className="mb-3"><OculonMark size={18} /></div>
                {["Overview", "Inbox", "Leads & Bookings", "Reviews", "AI Assistants", "Website", "Billing"].map((item, i) => (
                  <div
                    key={item}
                    className={`px-3 py-2 rounded-lg ${i === 1 ? "bg-[#00E5D1]/12 text-[#007A70] dark:text-[#00E5D1] font-medium" : "text-slate-600 dark:text-zinc-400"}`}
                  >
                    {item}
                  </div>
                ))}
              </aside>
              <div className="col-span-12 md:col-span-9 p-5 sm:p-6 space-y-5">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    ["Calls answered", "214"],
                    ["New leads", "38"],
                    ["Bookings", "61"],
                    ["Google rating", "4.9★"],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-xl border border-[#D5E1E3] dark:border-[#22222C] p-3.5">
                      <div className="text-[11px] text-slate-600 dark:text-zinc-500">{label}</div>
                      <div className="mt-1 font-heading text-xl font-semibold tabular-nums">{value}</div>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl border border-[#D5E1E3] dark:border-[#22222C] p-4">
                  <div className="flex items-center justify-between text-xs text-slate-600 dark:text-zinc-500">
                    <span>Leads per week · last 12 weeks</span>
                    <span className="text-[#007A70] dark:text-[#00E5D1] font-mono">sample data</span>
                  </div>
                  <div className="mt-4 flex items-end gap-2 h-32">
                    {BARS.map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        whileInView={{ height: `${h}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                        className="flex-1 rounded-t-md bg-gradient-to-t from-[#008A7E] to-[#5CFFF0]"
                      />
                    ))}
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-3 text-[13px]">
                  <div className="rounded-xl border border-[#D5E1E3] dark:border-[#22222C] p-3.5 flex items-center gap-3">
                    <Bot className="w-4 h-4 text-[#007A70] dark:text-[#00E5D1]" /> AI receptionist · <span className="text-[#007A70] dark:text-[#00E5D1]">answering</span>
                  </div>
                  <div className="rounded-xl border border-[#D5E1E3] dark:border-[#22222C] p-3.5 flex items-center gap-3">
                    <GitPullRequest className="w-4 h-4 text-[#007A70] dark:text-[#00E5D1]" /> Website · <span className="text-slate-600">design review</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Floating parallax cards */}
          <motion.div
            style={reduce ? undefined : { y: cardA }}
            className="hidden lg:flex absolute -start-2 top-24 w-64 rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white/95 dark:bg-[#111116]/95 backdrop-blur-xl p-4 shadow-2xl items-start gap-3"
          >
            <MessageSquare className="w-5 h-5 mt-0.5 text-[#007A70] dark:text-[#00E5D1] shrink-0" />
            <div className="text-xs leading-relaxed text-slate-600 dark:text-zinc-300">
              <div className="font-semibold text-[#0B1215] dark:text-white mb-1">New text · 9:47 pm</div>
              “Hi, my furnace stopped working — can someone come tomorrow?”
            </div>
          </motion.div>
          <motion.div
            style={reduce ? undefined : { y: cardB }}
            className="hidden lg:flex absolute -end-2 top-40 w-60 rounded-2xl border border-[#00E5D1]/40 bg-white/95 dark:bg-[#0C1617]/95 backdrop-blur-xl p-4 shadow-2xl items-center gap-3"
          >
            <TrendingUp className="w-5 h-5 text-[#007A70] dark:text-[#00E5D1]" />
            <div>
              <div className="font-heading text-2xl font-semibold tabular-nums">+12</div>
              <div className="text-[11px] text-slate-600 dark:text-zinc-400">new Google reviews</div>
            </div>
          </motion.div>
          <motion.div
            style={reduce ? undefined : { y: cardC }}
            className="hidden lg:flex absolute end-24 -bottom-6 rounded-full border border-[#D5E1E3] dark:border-[#22222C] bg-white/95 dark:bg-[#111116]/95 px-4 py-2.5 shadow-xl items-center gap-2 text-xs"
          >
            <CheckCircle2 className="w-4 h-4 text-[#00B8A8]" /> Appointment booked · Tue 8:00 am
            <Sparkles className="w-3.5 h-3.5 text-[#00E5D1]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
