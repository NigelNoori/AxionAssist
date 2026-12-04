import Link from "next/link";
import type { LucideIcon } from "lucide-react";

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
      <div>
        <h1 className="font-heading text-2xl sm:text-[28px] font-semibold tracking-[-0.02em]">{title}</h1>
        {description && <p className="mt-1.5 text-sm text-slate-600 dark:text-zinc-400 max-w-2xl">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function Panel({
  title,
  action,
  children,
  className = "",
  padded = true,
}: {
  title?: React.ReactNode;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  padded?: boolean;
}) {
  return (
    <section className={`rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] ${className}`}>
      {(title || action) && (
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-[#D5E1E3] dark:border-[#22222C]">
          {title && <h2 className="text-sm font-semibold">{title}</h2>}
          {action}
        </div>
      )}
      <div className={padded ? "p-5" : ""}>{children}</div>
    </section>
  );
}

export function StatCard({ label, value, delta, up = true }: { label: string; value: string; delta?: string; up?: boolean }) {
  return (
    <div className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] p-5">
      <div className="text-xs text-slate-500 dark:text-zinc-400">{label}</div>
      <div className="mt-2 font-heading text-2xl sm:text-[28px] font-semibold tabular-nums">{value}</div>
      {delta && (
        <div className={`mt-1 text-xs font-mono ${up ? "text-[#007A70] dark:text-[#00E5D1]" : "text-amber-600 dark:text-amber-400"}`}>{delta}</div>
      )}
    </div>
  );
}

const BADGE: Record<string, string> = {
  active: "bg-[#00E5D1]/15 text-[#007A70] dark:text-[#5CFFF0]",
  live: "bg-[#00E5D1]/15 text-[#007A70] dark:text-[#5CFFF0]",
  succeeded: "bg-[#00E5D1]/15 text-[#007A70] dark:text-[#5CFFF0]",
  paid: "bg-[#00E5D1]/15 text-[#007A70] dark:text-[#5CFFF0]",
  connected: "bg-[#00E5D1]/15 text-[#007A70] dark:text-[#5CFFF0]",
  resolved: "bg-[#00E5D1]/15 text-[#007A70] dark:text-[#5CFFF0]",
  qualified: "bg-[#00E5D1]/15 text-[#007A70] dark:text-[#5CFFF0]",
  running: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
  building: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
  scheduled: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
  contacted: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
  paused: "bg-amber-400/15 text-amber-700 dark:text-amber-300",
  pending: "bg-amber-400/15 text-amber-700 dark:text-amber-300",
  new: "bg-amber-400/15 text-amber-700 dark:text-amber-300",
  failed: "bg-red-500/15 text-red-700 dark:text-red-300",
  suspended: "bg-red-500/15 text-red-700 dark:text-red-300",
  draft: "bg-slate-400/15 text-slate-600 dark:text-zinc-400",
  done: "bg-slate-400/15 text-slate-600 dark:text-zinc-400",
};

export function Badge({ children, tone }: { children: React.ReactNode; tone?: string }) {
  const key = (tone ?? String(children)).toLowerCase();
  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium capitalize whitespace-nowrap ${BADGE[key] ?? BADGE.draft}`}>
      {key === "running" || key === "building" ? <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" /> : null}
      {children}
    </span>
  );
}

export function Button({
  children,
  href,
  variant = "secondary",
  size = "md",
  className = "",
  ...rest
}: {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md";
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const styles = {
    primary: "bg-[#00E5D1] text-[#070709] hover:bg-[#26F7E5] font-semibold",
    secondary: "border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#111116] hover:border-[#00E5D1] font-medium",
    ghost: "hover:bg-slate-100 dark:hover:bg-[#16161D] font-medium",
    danger: "border border-red-500/40 text-red-600 dark:text-red-400 hover:bg-red-500/10 font-medium",
  }[variant];
  const sizes = size === "sm" ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm";
  const cls = `inline-flex items-center justify-center gap-2 rounded-xl transition-colors cursor-pointer disabled:opacity-50 ${styles} ${sizes} ${className}`;
  if (href) return <Link href={href} className={cls}>{children}</Link>;
  return (
    <button type="button" className={cls} {...rest}>
      {children}
    </button>
  );
}

export function EmptyState({ icon: Icon, title, body, action }: { icon: LucideIcon; title: string; body: string; action?: React.ReactNode }) {
  return (
    <div className="text-center py-14 px-6">
      <div className="mx-auto w-12 h-12 rounded-2xl bg-[#00E5D1]/10 border border-[#00E5D1]/25 flex items-center justify-center">
        <Icon className="w-5 h-5 text-[#007A70] dark:text-[#00E5D1]" />
      </div>
      <h3 className="mt-4 font-heading text-lg font-semibold">{title}</h3>
      <p className="mt-1.5 text-sm text-slate-600 dark:text-zinc-400 max-w-sm mx-auto">{body}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Table({ head, children }: { head: string[]; children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-start text-xs text-slate-500 dark:text-zinc-400 border-b border-[#D5E1E3] dark:border-[#22222C]">
            {head.map((h) => (
              <th key={h} scope="col" className="px-5 py-3 font-medium whitespace-nowrap">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#D5E1E3] dark:divide-[#22222C]">{children}</tbody>
      </table>
    </div>
  );
}

export function Td({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <td className={`px-5 py-3.5 whitespace-nowrap ${className}`}>{children}</td>;
}

export function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-lg bg-slate-200/70 dark:bg-[#1A1A22] ${className}`} />;
}
