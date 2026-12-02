"use client";

import { useState } from "react";
import { Check, Sparkles } from "lucide-react";
import { Badge } from "@/components/dashboard/ui";
import type { REVIEWS } from "@/lib/demo-data";

type Review = (typeof REVIEWS)[number];

export function ReviewsView({ reviews: initial }: { reviews: Review[] }) {
  const [reviews, setReviews] = useState(initial);
  const [drafts, setDrafts] = useState<Record<string, string>>(() => Object.fromEntries(initial.map((r) => [r.id, r.draft])));
  return (
    <ul className="space-y-4">
      {reviews.map((r) => (
        <li key={r.id} className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-slate-200 dark:bg-[#1A1A22] flex items-center justify-center text-sm font-semibold">{r.author[0]}</span>
              <div>
                <div className="font-medium text-sm">{r.author}</div>
                <div className="text-xs text-slate-500 dark:text-zinc-400"><span className="text-amber-500" aria-label={`${r.rating} stars`}>{"★".repeat(r.rating)}<span className="text-slate-300 dark:text-zinc-700">{"★".repeat(5 - r.rating)}</span></span> · {r.date}</div>
              </div>
            </div>
            <Badge tone={r.replied ? "active" : "new"}>{r.replied ? "replied" : "needs reply"}</Badge>
          </div>
          <p className="mt-3 text-sm">{r.text}</p>
          {!r.replied && (
            <div className="mt-4 rounded-xl border border-[#00E5D1]/30 bg-[#00E5D1]/6 p-3">
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#008A7E] dark:text-[#00E5D1]"><Sparkles className="w-3.5 h-3.5" /> Suggested reply — edit before posting</div>
              <label htmlFor={`d-${r.id}`} className="sr-only">Reply to {r.author}</label>
              <textarea id={`d-${r.id}`} rows={3} value={drafts[r.id]} onChange={(e) => setDrafts((d) => ({ ...d, [r.id]: e.target.value }))} className="mt-2 w-full rounded-lg border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] px-3 py-2 text-sm outline-none focus:border-[#00E5D1]" />
              <button onClick={() => setReviews((all) => all.map((x) => (x.id === r.id ? { ...x, replied: true } : x)))} className="mt-2 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#00E5D1] text-[#070709] text-sm font-semibold cursor-pointer"><Check className="w-4 h-4" /> Post reply on Google</button>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
