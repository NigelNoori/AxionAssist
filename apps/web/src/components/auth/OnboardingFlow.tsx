"use client";

import { useState, useTransition } from "react";
import { ArrowLeft, ArrowRight, Bot, Check, GitBranch, Globe, Loader2, Megaphone, MessageSquare } from "lucide-react";
import { completeOnboarding } from "@/lib/actions/onboarding";
import { PLATFORM_PLANS } from "@/data/marketing";

const GOALS = [
  { id: "website", label: "Build a website", icon: Globe },
  { id: "agents", label: "Automate with AI agents", icon: Bot },
  { id: "marketing", label: "Run marketing", icon: Megaphone },
  { id: "chat", label: "Chat with AI models", icon: MessageSquare },
] as const;

type Goal = (typeof GOALS)[number]["id"];

export function OnboardingFlow({ initialPlan }: { initialPlan?: string }) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [goals, setGoals] = useState<Goal[]>([]);
  const [plan, setPlan] = useState<"free" | "starter" | "pro" | "agency">(
    (["free", "starter", "pro", "agency"].includes(initialPlan ?? "") ? initialPlan : "free") as "free",
  );
  const [pending, start] = useTransition();
  const steps = ["About you", "Goals", "Connect", "Plan"];
  const canNext = step === 0 ? name.trim() && company.trim() : step === 1 ? goals.length > 0 : true;
  const field =
    "mt-1.5 w-full rounded-xl bg-white dark:bg-[#0B0B10] border border-[#D5E1E3] dark:border-[#22222C] focus:border-[#008A7E] dark:focus:border-[#00E5D1] px-4 py-3 text-[15px] outline-none";

  return (
    <div>
      <ol className="flex items-center gap-2 mb-8" aria-label="Onboarding progress">
        {steps.map((s, i) => (
          <li key={s} className="flex-1">
            <div className={`h-1 rounded-full ${i <= step ? "bg-[#00E5D1]" : "bg-[#D5E1E3] dark:bg-[#22222C]"}`} />
            <span className={`mt-2 block text-[11px] font-mono ${i === step ? "text-[#008A7E] dark:text-[#00E5D1]" : "text-slate-400"}`}>{s}</span>
          </li>
        ))}
      </ol>

      {step === 0 && (
        <div className="space-y-4">
          <h1 className="font-heading text-3xl font-semibold">Let’s set up your workspace</h1>
          <label className="block"><span className="text-sm font-medium">Your name</span><input value={name} onChange={(e) => setName(e.target.value)} className={field} autoComplete="name" /></label>
          <label className="block"><span className="text-sm font-medium">Company or project name</span><input value={company} onChange={(e) => setCompany(e.target.value)} className={field} autoComplete="organization" /></label>
        </div>
      )}

      {step === 1 && (
        <div>
          <h1 className="font-heading text-3xl font-semibold">What do you want to do first?</h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">Pick all that apply — we’ll load the right templates.</p>
          <div className="mt-6 grid grid-cols-1 gap-3">
            {GOALS.map((g) => {
              const on = goals.includes(g.id);
              return (
                <button
                  key={g.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setGoals((prev) => (on ? prev.filter((x) => x !== g.id) : [...prev, g.id]))}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-xl border text-left text-sm font-medium transition-colors cursor-pointer ${
                    on ? "border-[#00E5D1] bg-[#00E5D1]/10" : "border-[#D5E1E3] dark:border-[#22222C] hover:border-[#00E5D1]/60"
                  }`}
                >
                  <g.icon className="w-4 h-4 text-[#008A7E] dark:text-[#00E5D1]" /> {g.label}
                  {on && <Check className="ml-auto w-4 h-4 text-[#008A7E] dark:text-[#00E5D1]" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <h1 className="font-heading text-3xl font-semibold">Connect GitHub</h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">Lets agents create repos and open pull requests. You can skip this and do it later from Integrations.</p>
          <a href="/api/integrations/github/install" className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-[#D5E1E3] dark:border-[#22222C] text-sm font-medium hover:border-[#00E5D1]">
            <GitBranch className="w-4 h-4" /> Install the GitHub App
          </a>
        </div>
      )}

      {step === 3 && (
        <div>
          <h1 className="font-heading text-3xl font-semibold">Choose a plan</h1>
          <div className="mt-6 space-y-2.5">
            {PLATFORM_PLANS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPlan(p.id)}
                aria-pressed={plan === p.id}
                className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                  plan === p.id ? "border-[#00E5D1] bg-[#00E5D1]/10" : "border-[#D5E1E3] dark:border-[#22222C]"
                }`}
              >
                <span>
                  <span className="block text-sm font-semibold">{p.name}</span>
                  <span className="block text-xs text-slate-500 dark:text-zinc-400">{p.credits}</span>
                </span>
                <span className="font-heading font-semibold tabular-nums">${p.monthly}<span className="text-xs font-normal text-slate-500">/mo</span></span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-8 flex items-center justify-between">
        <button type="button" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-zinc-400 disabled:opacity-0 cursor-pointer">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        {step < steps.length - 1 ? (
          <button type="button" disabled={!canNext} onClick={() => setStep((s) => s + 1)} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#00E5D1] text-[#070709] text-sm font-semibold disabled:opacity-40 cursor-pointer">
            {step === 2 ? "Skip for now" : "Continue"} <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            disabled={pending}
            onClick={() => start(() => completeOnboarding({ name, company, goals, plan }))}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#00E5D1] text-[#070709] text-sm font-semibold disabled:opacity-60 cursor-pointer"
          >
            {pending && <Loader2 className="w-4 h-4 animate-spin" />} Open my dashboard
          </button>
        )}
      </div>
    </div>
  );
}
