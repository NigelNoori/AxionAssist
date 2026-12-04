"use client";

import { useState } from "react";
import { Bot, MessageCircle, MessageSquareText, Phone, Share2, Star } from "lucide-react";
import type { Assistant } from "@/lib/demo-data";

const ICON = { chat: MessageCircle, phone: Phone, sms: MessageSquareText, social: Share2, reviews: Star } as const;

export function AssistantsView({ assistants }: { assistants: Assistant[] }) {
  const [state, setState] = useState(assistants);
  const [editing, setEditing] = useState<string | null>(null);
  const [saved, setSaved] = useState<string | null>(null);
  const update = (id: string, patch: Partial<Assistant>) => setState((all) => all.map((a) => (a.id === id ? { ...a, ...patch } : a)));

  return (
    <div className="grid md:grid-cols-2 gap-4">
      {state.map((a) => {
        const Icon = ICON[a.type] ?? Bot;
        return (
          <section key={a.id} className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#00E5D1]/12 text-[#008A7E] dark:text-[#00E5D1] flex items-center justify-center"><Icon className="w-5 h-5" /></span>
                <div>
                  <h2 className="font-semibold">{a.name}</h2>
                  <p className="text-xs text-slate-500 dark:text-zinc-400">{a.enabled ? a.status : "Paused"}</p>
                </div>
              </div>
              <button
                role="switch"
                aria-checked={a.enabled}
                aria-label={`${a.enabled ? "Pause" : "Turn on"} ${a.name}`}
                onClick={() => update(a.id, { enabled: !a.enabled })}
                className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer ${a.enabled ? "bg-[#00E5D1]" : "bg-slate-300 dark:bg-[#2A2A38]"}`}
              >
                <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-[inset-inline-start] ${a.enabled ? "start-[22px]" : "start-0.5"}`} />
              </button>
            </div>
            <p className="mt-3 text-sm text-slate-600 dark:text-zinc-400">{a.detail}</p>
            <div className="mt-3 text-sm"><b className="tabular-nums">{a.handled30d}</b> <span className="text-slate-500 dark:text-zinc-400">handled in the last 30 days</span></div>
            {editing === a.id ? (
              <div className="mt-4">
                <label htmlFor={`g-${a.id}`} className="text-xs font-medium">Greeting / first message</label>
                <textarea id={`g-${a.id}`} rows={2} value={a.greeting} onChange={(e) => update(a.id, { greeting: e.target.value })} className="mt-1 w-full rounded-lg border border-[#D5E1E3] dark:border-[#22222C] bg-transparent px-3 py-2 text-sm outline-none focus:border-[#00E5D1]" />
                <button onClick={() => { setEditing(null); setSaved(a.id); setTimeout(() => setSaved(null), 1800); }} className="mt-2 px-3.5 py-1.5 rounded-lg bg-[#00E5D1] text-[#070709] text-sm font-semibold cursor-pointer">Save</button>
              </div>
            ) : (
              <div className="mt-4 flex items-center gap-3">
                <button onClick={() => setEditing(a.id)} className="px-3 py-1.5 rounded-lg border border-[#D5E1E3] dark:border-[#22222C] text-xs font-medium cursor-pointer hover:border-[#00E5D1]">Edit greeting</button>
                {saved === a.id && <span className="text-xs text-[#008A7E] dark:text-[#00E5D1]">Saved</span>}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
