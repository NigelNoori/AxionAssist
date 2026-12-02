"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Badge } from "@/components/dashboard/ui";
import type { ALL_REQUESTS } from "@/lib/demo-data";

type Req = (typeof ALL_REQUESTS)[number] & { thread?: { who: string; text: string }[] };
const sel = "rounded-lg border border-[#D5E1E3] dark:border-[#22222C] bg-transparent px-2.5 py-1.5 text-xs outline-none focus:border-[#00E5D1]";

export function RequestsInbox({ initial, me }: { initial: Req[]; me: string }) {
  const [reqs, setReqs] = useState<Req[]>(initial.map((r) => ({ ...r, thread: [{ who: r.client, text: r.subject }] })));
  const [activeId, setActiveId] = useState(initial[0]?.id);
  const [reply, setReply] = useState("");
  const active = reqs.find((r) => r.id === activeId);
  const patch = (p: Partial<Req>) => setReqs((all) => all.map((r) => (r.id === activeId ? { ...r, ...p } : r)));

  return (
    <div className="grid lg:grid-cols-[380px_1fr] gap-4 min-h-[560px]">
      <ul className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] divide-y divide-[#D5E1E3] dark:divide-[#22222C] overflow-hidden h-fit">
        {reqs.map((r) => (
          <li key={r.id}>
            <button onClick={() => setActiveId(r.id)} className={`w-full text-left px-4 py-3.5 cursor-pointer ${r.id === activeId ? "bg-[#00E5D1]/8" : "hover:bg-slate-50 dark:hover:bg-[#111116]"}`}>
              <div className="flex justify-between gap-2 text-sm font-medium"><span className="truncate">{r.subject}</span><span className="text-[11px] font-mono text-slate-400 shrink-0">{r.id}</span></div>
              <div className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">{r.client} · {r.type} · {r.updated}</div>
              <div className="mt-1.5 flex gap-1.5"><Badge tone={r.status === "done" ? "active" : r.status === "in progress" ? "running" : "new"}>{r.status}</Badge>{r.priority === "high" && <Badge tone="failed">high</Badge>}</div>
            </button>
          </li>
        ))}
      </ul>
      {active && (
        <section className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] flex flex-col">
          <header className="px-5 py-4 border-b border-[#D5E1E3] dark:border-[#22222C] flex flex-wrap items-center justify-between gap-3">
            <div><div className="font-semibold">{active.subject}</div><div className="text-xs text-slate-500 dark:text-zinc-400">{active.client} · {active.type}</div></div>
            <div className="flex flex-wrap gap-2">
              <label className="sr-only" htmlFor="assignee">Assignee</label>
              <select id="assignee" className={sel} value={active.assignee} onChange={(e) => patch({ assignee: e.target.value })}>
                <option>Unassigned</option><option>Master Admin</option><option>Agents Admin</option>
              </select>
              <label className="sr-only" htmlFor="status">Status</label>
              <select id="status" className={sel} value={active.status} onChange={(e) => patch({ status: e.target.value })}>
                <option value="open">Open</option><option value="in progress">In progress</option><option value="done">Done</option>
              </select>
            </div>
          </header>
          <ol className="flex-1 p-5 space-y-3">
            {active.thread?.map((t, i) => (
              <li key={i} className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm ${t.who === me ? "ml-auto bg-[#00E5D1] text-[#070709]" : "bg-slate-100 dark:bg-[#16161D]"}`}>
                <div className="text-[10.5px] font-mono uppercase opacity-60 mb-0.5">{t.who}</div>{t.text}
              </li>
            ))}
          </ol>
          <form onSubmit={(e) => { e.preventDefault(); if (!reply.trim()) return; patch({ thread: [...(active.thread ?? []), { who: me, text: reply.trim() }], status: active.status === "open" ? "in progress" : active.status, updated: "Just now" }); setReply(""); }} className="p-4 border-t border-[#D5E1E3] dark:border-[#22222C] flex gap-2">
            <label htmlFor="ar" className="sr-only">Reply to client</label>
            <input id="ar" value={reply} onChange={(e) => setReply(e.target.value)} placeholder="Reply to the client (they get an email + see it in their dashboard)…" className="flex-1 rounded-xl border border-[#D5E1E3] dark:border-[#22222C] bg-transparent px-3.5 py-2 text-sm outline-none focus:border-[#00E5D1]" />
            <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#00E5D1] text-[#070709] text-sm font-semibold cursor-pointer"><Send className="w-4 h-4" /> Reply</button>
          </form>
        </section>
      )}
    </div>
  );
}
