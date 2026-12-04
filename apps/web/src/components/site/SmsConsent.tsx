"use client";

import Link from "next/link";
import { SMS_CONSENT_TEXT } from "@/lib/legal";

/**
 * SMS opt-in for any form that collects a phone number (Toll-Free Verification / CASL):
 * optional, never pre-checked, not required to submit, links to /privacy and /terms.
 */
export function SmsConsent({ name = "smsConsent", checked, onChange, compact = false }: { name?: string; checked?: boolean; onChange?: (v: boolean) => void; compact?: boolean }) {
  const controlled = checked !== undefined;
  return (
    <label className={`flex items-start gap-2.5 rounded-xl border border-[#D5E1E3] dark:border-[#22222C] bg-slate-50/70 dark:bg-[#0B0B10] ${compact ? "p-2.5" : "p-3"} cursor-pointer`}>
      <input
        type="checkbox"
        name={name}
        value="yes"
        {...(controlled ? { checked, onChange: (e: React.ChangeEvent<HTMLInputElement>) => onChange?.(e.target.checked) } : { defaultChecked: false })}
        className="mt-0.5 w-4 h-4 shrink-0 accent-[#008A7E] cursor-pointer"
      />
      <span className={`${compact ? "text-[11px]" : "text-xs"} leading-relaxed text-slate-600 dark:text-zinc-400`}>
        {SMS_CONSENT_TEXT} View our{" "}
        <Link href="/privacy" target="_blank" className="underline text-[#007A70] dark:text-[#00E5D1]">Privacy Policy</Link> and{" "}
        <Link href="/terms" target="_blank" className="underline text-[#007A70] dark:text-[#00E5D1]">Terms of Service</Link>.
      </span>
    </label>
  );
}
