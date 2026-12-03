"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { monthGrid, monthLabel, shiftMonth, type DayStatus } from "@/lib/bookings/config";

export const STATUS_STYLE: Record<DayStatus, { cell: string; dot: string }> = {
  available: { cell: "bg-[#00E5D1]/10 hover:bg-[#00E5D1]/20 text-[#0B1215] dark:text-white border-[#00A898]/35", dot: "bg-[#00A898]" },
  booked: { cell: "bg-amber-400/12 hover:bg-amber-400/22 text-[#0B1215] dark:text-white border-amber-500/35", dot: "bg-amber-500" },
  full: { cell: "bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/30", dot: "bg-rose-500" },
  closed: { cell: "text-slate-400 dark:text-zinc-600 border-transparent", dot: "bg-slate-300 dark:bg-zinc-700" },
};

export interface DayCell {
  status: DayStatus;
  /** Small text under the date, e.g. "3 left" or "2 meetings". */
  note?: string;
  /** Can this day be clicked? */
  selectable: boolean;
  /** Extra marker, e.g. pending requests on the admin calendar. */
  badge?: string;
}

export function MonthCalendar({
  month,
  onMonth,
  selected,
  onSelect,
  cell,
  today,
  legend,
  canPrev = true,
  canNext = true,
}: {
  month: string;
  onMonth: (m: string) => void;
  selected?: string | null;
  onSelect: (day: string) => void;
  cell: (day: string) => DayCell;
  today: string;
  legend: { status: DayStatus; label: string }[];
  canPrev?: boolean;
  canNext?: boolean;
}) {
  const days = monthGrid(month);
  const inMonth = (d: string) => d.slice(0, 7) === month.slice(0, 7);
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <button type="button" onClick={() => onMonth(shiftMonth(month, -1))} disabled={!canPrev} aria-label="Previous month" className="w-9 h-9 rounded-lg border border-[#D5E1E3] dark:border-[#22222C] flex items-center justify-center disabled:opacity-30 cursor-pointer disabled:cursor-default">
          <ChevronLeft className="w-4 h-4" />
        </button>
        <h3 className="font-heading font-semibold" aria-live="polite">{monthLabel(month)}</h3>
        <button type="button" onClick={() => onMonth(shiftMonth(month, 1))} disabled={!canNext} aria-label="Next month" className="w-9 h-9 rounded-lg border border-[#D5E1E3] dark:border-[#22222C] flex items-center justify-center disabled:opacity-30 cursor-pointer disabled:cursor-default">
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-mono uppercase tracking-wide text-slate-500 dark:text-zinc-500 mb-1.5">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <div key={d}>{d}</div>)}
      </div>
      <div role="grid" className="grid grid-cols-7 gap-1.5">
        {days.map((d) => {
          if (!inMonth(d)) return <div key={d} aria-hidden className="aspect-square sm:aspect-[1.1]" />;
          const c = cell(d);
          const st = STATUS_STYLE[c.status];
          const isSel = selected === d;
          return (
            <button
              key={d}
              type="button"
              role="gridcell"
              disabled={!c.selectable}
              onClick={() => onSelect(d)}
              aria-selected={isSel}
              aria-label={`${d}: ${c.note ?? c.status}`}
              className={`relative aspect-square sm:aspect-[1.1] rounded-xl border text-left p-1.5 sm:p-2 transition-colors ${st.cell} ${c.selectable ? "cursor-pointer" : "cursor-default"} ${isSel ? "ring-2 ring-[#008A7E] dark:ring-[#00E5D1] ring-offset-1 ring-offset-white dark:ring-offset-[#0D0D12]" : ""}`}
            >
              <span className={`text-sm font-semibold tabular-nums ${d === today ? "underline decoration-2 underline-offset-4 decoration-[#00A898]" : ""}`}>{Number(d.slice(8))}</span>
              {c.badge && <span className="absolute top-1.5 right-1.5 min-w-4 h-4 px-1 rounded-full bg-amber-500 text-white text-[10px] font-bold leading-4 text-center">{c.badge}</span>}
              {c.note && <span className="absolute bottom-1.5 left-1.5 right-1.5 hidden sm:block truncate text-[10.5px] leading-tight opacity-80">{c.note}</span>}
              {c.status !== "closed" && <span className={`sm:hidden absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full ${st.dot}`} />}
            </button>
          );
        })}
      </div>
      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-600 dark:text-zinc-400">
        {legend.map((l) => (
          <li key={l.status} className="inline-flex items-center gap-1.5"><span className={`w-2.5 h-2.5 rounded-full ${STATUS_STYLE[l.status].dot}`} />{l.label}</li>
        ))}
      </ul>
    </div>
  );
}
