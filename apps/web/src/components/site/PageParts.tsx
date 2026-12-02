import Link from "next/link";
import { ChevronDown } from "lucide-react";

export function PageHero({
  eyebrow,
  title,
  intro,
  children,
  align = "left",
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
  align?: "left" | "center";
}) {
  return (
    <section className="relative overflow-hidden bg-architectural-grid border-b border-[#D5E1E3] dark:border-[#22222C]/70">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/3 w-[640px] h-[640px] amber-glow-radial" />
      <div className={`relative max-w-[1320px] mx-auto px-6 lg:px-10 pt-16 pb-16 sm:pt-24 sm:pb-20 ${align === "center" ? "text-center" : ""}`}>
        <p className={`inline-flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase text-[#008A7E] dark:text-[#00E5D1] ${align === "center" ? "justify-center" : ""}`}>
          <span aria-hidden="true" className="w-6 h-[2px] bg-current" />
          {eyebrow}
        </p>
        <h1 className={`mt-4 font-heading text-4xl sm:text-5xl lg:text-[3.6rem] leading-[1.05] font-semibold tracking-[-0.03em] text-[#0B1215] dark:text-white ${align === "center" ? "mx-auto max-w-3xl" : "max-w-3xl"}`}>
          {title}
        </h1>
        {intro && (
          <p className={`mt-5 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-zinc-300 ${align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>
            {intro}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}

export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  title?: React.ReactNode;
  intro?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`py-20 sm:py-24 px-6 lg:px-10 max-w-[1320px] mx-auto ${className}`}>
      {(eyebrow || title) && (
        <div className="max-w-2xl mb-12">
          {eyebrow && <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#008A7E] dark:text-[#00E5D1]">{eyebrow}</p>}
          {title && <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-semibold leading-tight text-[#0B1215] dark:text-white">{title}</h2>}
          {intro && <p className="mt-4 text-[15px] leading-relaxed text-slate-600 dark:text-zinc-400">{intro}</p>}
        </div>
      )}
      {children}
    </section>
  );
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white/85 dark:bg-[#111116]/75 backdrop-blur-xl shadow-[0_10px_30px_rgba(11,18,21,0.04)] dark:shadow-none ${className}`}>
      {children}
    </div>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-[#D5E1E3] dark:divide-[#22222C] border-y border-[#D5E1E3] dark:border-[#22222C]">
      {items.map((item) => (
        <details key={item.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-[#0B1215] dark:text-white">
            {item.q}
            <ChevronDown className="w-4 h-4 shrink-0 text-[#008A7E] dark:text-[#00E5D1] transition-transform group-open:rotate-180" />
          </summary>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-zinc-400">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBanner({
  title = "Ready to stop missing customers?",
  body = "Book a free 20-minute call. We’ll show you what we’d do for your business — no obligation.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="px-6 lg:px-10 max-w-[1320px] mx-auto py-12">
      <div className="relative overflow-hidden rounded-3xl border border-[#008A7E]/40 dark:border-[#00E5D1]/40 bg-white/90 dark:bg-[#0C1416]/90 p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 w-[420px] h-[420px] amber-glow-radial" />
        <div className="relative">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#0B1215] dark:text-white">{title}</h2>
          <p className="mt-3 text-[15px] text-slate-600 dark:text-zinc-300 max-w-xl">{body}</p>
        </div>
        <div className="relative flex flex-wrap gap-3">
          <Link href="/contact" className="inline-flex items-center px-6 py-3 rounded-full bg-[#00E5D1] text-[#070709] text-sm font-semibold hover:bg-[#26F7E5] transition-colors">
            Book a free call
          </Link>
          <Link href="/pricing" className="inline-flex items-center px-6 py-3 rounded-full border border-[#D5E1E3] dark:border-[#22222C] text-sm font-medium hover:border-[#00E5D1] transition-colors">
            See pricing
          </Link>
        </div>
      </div>
    </section>
  );
}

export function StatusPill({ status }: { status: "available" | "beta" | "coming-soon" | string }) {
  const map: Record<string, string> = {
    available: "bg-[#00E5D1]/15 text-[#007A70] dark:text-[#5CFFF0]",
    beta: "bg-amber-400/15 text-amber-700 dark:text-amber-300",
    "coming-soon": "bg-slate-400/15 text-slate-600 dark:text-zinc-400",
  };
  return (
    <span className={`inline-flex px-2.5 py-1 rounded-full font-mono text-[10.5px] uppercase tracking-wide ${map[status] ?? map["coming-soon"]}`}>
      {status.replace("-", " ")}
    </span>
  );
}
