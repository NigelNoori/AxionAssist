"use client";

import { useState } from "react";
import { BUILD_STAGES, type BUILDS } from "@/lib/demo-data";

type Build = (typeof BUILDS)[number];
const PROGRESS: Record<string, number> = { Discovery: 10, Design: 30, Build: 55, "Client review": 80, Launched: 100 };

export function BuildsBoard({ initial }: { initial: Build[] }) {
  const [builds, setBuilds] = useState(initial);
  return (
    <div className="grid md:grid-cols-3 xl:grid-cols-5 gap-4">
      {BUILD_STAGES.map((stage) => {
        const items = builds.filter((b) => b.stage === stage);
        return (
          <section key={stage} className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white/60 dark:bg-[#0B0B0F] p-3">
            <h2 className="px-1 pb-2 flex justify-between text-xs font-semibold"><span>{stage}</span><span className="text-slate-400">{items.length}</span></h2>
            <ul className="space-y-2.5">
              {items.map((b) => (
                <li key={b.id} className="rounded-xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#111116] p-3 text-sm">
                  <div className="font-medium">{b.item}</div>
                  <div className="text-xs text-slate-500 dark:text-zinc-400">{b.client}</div>
                  <div className="mt-2 h-1.5 rounded-full bg-[#D5E1E3] dark:bg-[#22222C] overflow-hidden"><div className="h-full bg-[#00A898] dark:bg-[#00E5D1]" style={{ width: `${b.progress}%` }} /></div>
                  <div className="mt-1.5 flex justify-between text-[11px] text-slate-500"><span>{b.owner}</span><span>due {b.due}</span></div>
                  <label className="sr-only" htmlFor={`st-${b.id}`}>Move {b.item} to stage</label>
                  <select id={`st-${b.id}`} value={b.stage} onChange={(e) => setBuilds((all) => all.map((x) => (x.id === b.id ? { ...x, stage: e.target.value, progress: PROGRESS[e.target.value] } : x)))} className="mt-2 w-full rounded-lg border border-[#D5E1E3] dark:border-[#22222C] bg-transparent px-2 py-1 text-xs">
                    {BUILD_STAGES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </li>
              ))}
              {items.length === 0 && <li className="px-1 py-6 text-center text-xs text-slate-400">Empty</li>}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
