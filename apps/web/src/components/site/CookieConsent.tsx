"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const KEY = "axion-consent";
export type Consent = "all" | "essential";

export function getConsent(): Consent | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "all" || v === "essential" ? v : null;
  } catch {
    return null;
  }
}

/** Analytics only load after "Accept all". Re-open with window.dispatchEvent(new Event("axion:consent")). */
export function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!getConsent()) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener("axion:consent", reopen);
    return () => window.removeEventListener("axion:consent", reopen);
  }, []);

  function choose(c: Consent) {
    try {
      localStorage.setItem(KEY, c);
      document.cookie = `${KEY}=${c}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new CustomEvent("axion:consent-changed", { detail: c }));
    setOpen(false);
  }

  if (!open) return null;
  return (
    <div role="dialog" aria-label="Cookie preferences" className="fixed bottom-4 start-4 end-4 sm:end-auto sm:max-w-sm z-[55] rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white/95 dark:bg-[#0D0D12]/95 backdrop-blur-xl p-5 shadow-2xl">
      <p className="text-sm text-slate-700 dark:text-zinc-300">
        We use essential cookies to run the site and, with your OK, analytics to improve it.{" "}
        <Link href="/cookies" className="underline">Read our cookie policy</Link>
      </p>
      <div className="mt-4 flex gap-2">
        <button onClick={() => choose("all")} className="px-4 py-2 rounded-full bg-[#00E5D1] text-[#070709] text-xs font-semibold cursor-pointer">Accept all</button>
        <button onClick={() => choose("essential")} className="px-4 py-2 rounded-full border border-[#D5E1E3] dark:border-[#2A2A38] text-xs font-medium cursor-pointer">Essential only</button>
      </div>
    </div>
  );
}
