"use client";

import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";
import { PLATFORM_PLANS } from "@/data/marketing";

export function PlatformPricing() {
  const [yearly, setYearly] = useState(true);
  return (
    <div>
      <div className="flex justify-center">
        <div role="radiogroup" aria-label="Billing period" className="inline-flex p-1 rounded-full border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#111116]">
          {[
            { label: "Monthly", value: false },
            { label: "Yearly · save ~17%", value: true },
          ].map((o) => (
            <button
              key={o.label}
              role="radio"
              aria-checked={yearly === o.value}
              onClick={() => setYearly(o.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                yearly === o.value ? "bg-[#00E5D1] text-[#070709]" : "text-slate-600 dark:text-zinc-400"
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-10 grid sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {PLATFORM_PLANS.map((plan) => {
          const price = yearly ? plan.yearly : plan.monthly;
          return (
            <div
              key={plan.id}
              className={`relative rounded-3xl p-7 flex flex-col ${
                plan.featured
                  ? "border-2 border-[#00E5D1] bg-[#EBF7F6] dark:bg-[#0C1617] shadow-[0_20px_60px_rgba(0,229,209,0.15)]"
                  : "border border-[#D5E1E3] dark:border-[#22222C] bg-white/85 dark:bg-[#111116]/75"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-7 px-3 py-1 rounded-full bg-[#00E5D1] text-[#070709] font-mono text-[10.5px] font-semibold uppercase tracking-wide">
                  Most popular
                </span>
              )}
              <h3 className="font-heading text-xl font-semibold">{plan.name}</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">{plan.tagline}</p>
              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="font-heading text-4xl font-semibold tabular-nums">${price}</span>
                <span className="text-sm text-slate-500 dark:text-zinc-400">CAD / mo</span>
              </div>
              <p className="mt-1 text-xs text-slate-500 dark:text-zinc-500 h-4">{yearly && price > 0 ? `Billed $${price * 12} yearly` : ""}</p>
              <p className="mt-4 font-mono text-xs text-[#008A7E] dark:text-[#00E5D1]">{plan.credits}</p>
              <ul className="mt-5 space-y-2.5 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#008A7E] dark:text-[#00E5D1]" /> {f}
                  </li>
                ))}
              </ul>
              <Link
                href={`/signup?plan=${plan.id}&interval=${yearly ? "year" : "month"}`}
                className={`mt-7 inline-flex justify-center px-5 py-3 rounded-full text-sm font-semibold transition-colors ${
                  plan.featured
                    ? "bg-[#00E5D1] text-[#070709] hover:bg-[#26F7E5]"
                    : "border border-[#D5E1E3] dark:border-[#2A2A38] hover:border-[#00E5D1]"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
