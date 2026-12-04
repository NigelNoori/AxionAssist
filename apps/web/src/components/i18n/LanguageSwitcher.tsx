"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Languages } from "lucide-react";
import { LANGS, currentLang, setLang, type Lang } from "@/lib/i18n/config";

export function LanguageSwitcher({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const [lang, setCur] = useState<Lang>("en");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => setCur(currentLang()), []);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  const cur = LANGS.find((l) => l.code === lang) ?? LANGS[0];

  return (
    <div ref={ref} className={`relative shrink-0 ${className}`} translate="no">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${cur.short} — Language / Langue / زبان`}
        title="Language / Langue / زبان"
        className={`${compact ? "h-9 rounded-lg px-2" : "h-10 rounded-full px-3"} inline-flex items-center gap-1.5 border border-[#D5E1E3] dark:border-[#22222C] bg-white/85 dark:bg-[#111116]/85 text-[#0B1215] dark:text-zinc-200 hover:border-[#008A7E] dark:hover:border-[#00E5D1] hover:text-[#007A70] dark:hover:text-[#00E5D1] text-xs font-semibold cursor-pointer transition-colors`}
      >
        <Languages className="w-4 h-4" />
        <span>{cur.short}</span>
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label="Language"
          className="absolute end-0 mt-2 w-40 z-[80] rounded-xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#111116] shadow-lg p-1"
        >
          {LANGS.map((l) => (
            <li key={l.code}>
              <button
                type="button"
                role="option"
                aria-selected={l.code === lang}
                dir={l.dir}
                lang={l.htmlLang}
                onClick={() => (l.code === lang ? setOpen(false) : setLang(l.code))}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-sm cursor-pointer ${l.code === lang ? "bg-[#00E5D1]/12 text-[#007A70] dark:text-[#5CFFF0] font-medium" : "hover:bg-slate-100 dark:hover:bg-[#16161D]"} ${l.code === "fa" ? "font-farsi" : ""}`}
              >
                {l.label}
                {l.code === lang && <Check className="w-4 h-4" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
