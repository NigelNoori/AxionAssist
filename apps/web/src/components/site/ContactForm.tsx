"use client";

import Link from "next/link";
import { SmsConsent } from "./SmsConsent";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { LISTED_SERVICES, WEB_TIERS } from "@/data/marketing";

const BUDGETS = ["Under $1,500", "$1,500 – $3,000", "$3,000 – $5,000", "$5,000+", "Monthly plan only", "Not sure yet"];

export function ContactForm({ defaultService }: { defaultService?: string }) {
  const initialService =
    LISTED_SERVICES.find((s) => s.slug === defaultService)?.name ??
    (WEB_TIERS.find((p) => p.id === defaultService) ? `Website — ${WEB_TIERS.find((p) => p.id === defaultService)!.name}` : "Not sure yet");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const [ref, setRef] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    setState("sending");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, smsConsent: form.get("smsConsent") === "yes", source: "contact_form" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      setRef(data.referenceId);
      setState("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setState("idle");
    }
  }

  if (state === "done") {
    return (
      <div role="status" className="rounded-3xl border border-[#00E5D1]/50 bg-[#00E5D1]/8 p-10 text-center">
        <CheckCircle2 className="mx-auto w-10 h-10 text-[#00B8A8]" />
        <h2 className="mt-4 font-heading text-2xl font-semibold">Message received</h2>
        <p className="mt-2 text-slate-600 dark:text-zinc-300">Thanks! We’ll reply within one business day. Your reference is <span className="font-mono font-semibold">{ref}</span>.</p>
      </div>
    );
  }

  const field =
    "w-full rounded-xl bg-white dark:bg-[#0B0B10] border border-[#D5E1E3] dark:border-[#22222C] focus:border-[#008A7E] dark:focus:border-[#00E5D1] px-4 py-3 text-[15px] outline-none transition-colors";

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="grid sm:grid-cols-2 gap-5">
        <label className="block">
          <span className="text-sm font-medium">Full name *</span>
          <input name="name" required autoComplete="name" className={`mt-1.5 ${field}`} />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Email *</span>
          <input name="email" type="email" required autoComplete="email" className={`mt-1.5 ${field}`} />
        </label>
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <label className="block">
          <span className="text-sm font-medium">Business name</span>
          <input name="company" autoComplete="organization" className={`mt-1.5 ${field}`} />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Phone</span>
          <input name="phone" type="tel" autoComplete="tel" className={`mt-1.5 ${field}`} />
        </label>
      </div>
      <SmsConsent />
      <div className="grid sm:grid-cols-2 gap-5">
        <label className="block">
          <span className="text-sm font-medium">Interested in</span>
          <select name="service" defaultValue={initialService} className={`mt-1.5 ${field}`}>
            {LISTED_SERVICES.map((s) => (
              <option key={s.slug}>{s.name}</option>
            ))}
            {WEB_TIERS.map((p) => (
              <option key={p.id}>Website — {p.name}</option>
            ))}
            <option>Not sure yet</option>
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-medium">Budget (optional)</span>
          <select name="budget" defaultValue="Not sure yet" className={`mt-1.5 ${field}`}>
            {BUDGETS.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="block">
        <span className="text-sm font-medium">How can we help?</span>
        <textarea name="details" rows={5} className={`mt-1.5 ${field} resize-y`} placeholder="Your business, your current website (if any), and what you’d like help with" />
      </label>
      {error && <p role="alert" className="text-sm text-amber-600 dark:text-amber-400">{error}</p>}
      <button
        type="submit"
        disabled={state === "sending"}
        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#00E5D1] text-[#070709] text-sm font-semibold hover:bg-[#26F7E5] disabled:opacity-60 transition-colors cursor-pointer"
      >
        {state === "sending" && <Loader2 className="w-4 h-4 animate-spin" />} Send message
      </button>
      <p className="text-xs text-slate-600 dark:text-zinc-500">We never sell or share your details. See our <Link href="/privacy" className="underline">Privacy Policy</Link>.</p>
    </form>
  );
}
