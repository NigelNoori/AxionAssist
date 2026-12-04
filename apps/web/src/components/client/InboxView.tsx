"use client";

import { useEffect, useMemo, useState } from "react";
import { Bot, CheckCircle2, Send, User } from "lucide-react";
import { Badge } from "@/components/dashboard/ui";
import { ChannelIcon, CHANNEL_LABEL } from "./ChannelIcon";
import type { Channel, InboxItem } from "@/lib/demo-data";

const FILTERS: { id: "all" | Channel; label: string }[] = [
  { id: "all", label: "All" },
  { id: "call", label: "Calls" },
  { id: "sms", label: "Texts" },
  { id: "chat", label: "Chats" },
  { id: "social", label: "Social" },
  { id: "form", label: "Forms" },
  { id: "review", label: "Reviews" },
];

export function InboxView({ items: initial }: { items: InboxItem[] }) {
  const [items, setItems] = useState(initial);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const [activeId, setActiveId] = useState(initial[0]?.id);
  const [reply, setReply] = useState("");

  useEffect(() => {
    const h = window.location.hash.slice(1);
    if (h && initial.some((i) => i.id === h)) setActiveId(h);
  }, [initial]);

  const list = useMemo(() => items.filter((i) => filter === "all" || i.channel === filter), [items, filter]);
  const active = items.find((i) => i.id === activeId);

  const send = () => {
    if (!reply.trim() || !active) return;
    setItems((all) => all.map((i) => (i.id === active.id ? { ...i, status: "handled", transcript: [...i.transcript, { who: "you", text: reply.trim() }] } : i)));
    setReply("");
  };
  const markDone = () => active && setItems((all) => all.map((i) => (i.id === active.id ? { ...i, status: "handled" } : i)));

  return (
    <div className="grid lg:grid-cols-[360px_1fr] gap-4 min-h-[600px]">
      <section className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] overflow-hidden flex flex-col">
        <div className="flex flex-wrap gap-1.5 p-3 border-b border-[#D5E1E3] dark:border-[#22222C]">
          {FILTERS.map((f) => (
            <button key={f.id} onClick={() => { setFilter(f.id); const first = items.find((i) => f.id === "all" || i.channel === f.id); if (first) setActiveId(first.id); }} aria-pressed={filter === f.id} className={`px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer ${filter === f.id ? "bg-[#00E5D1]/15 text-[#007A70] dark:text-[#5CFFF0]" : "text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-[#16161D]"}`}>
              {f.label}
            </button>
          ))}
        </div>
        <ul className="flex-1 overflow-y-auto divide-y divide-[#D5E1E3] dark:divide-[#22222C]">
          {list.map((m) => (
            <li key={m.id}>
              <button onClick={() => setActiveId(m.id)} className={`w-full text-start flex gap-3 px-4 py-3.5 cursor-pointer ${m.id === activeId ? "bg-[#00E5D1]/8" : "hover:bg-slate-50 dark:hover:bg-[#111116]"}`}>
                <span className="mt-0.5 w-8 h-8 shrink-0 rounded-lg bg-[#00E5D1]/12 text-[#008A7E] dark:text-[#00E5D1] flex items-center justify-center"><ChannelIcon channel={m.channel} /></span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2 text-sm font-medium"><span className="truncate">{m.from}</span><span className="text-[11px] font-mono text-slate-400 shrink-0">{m.time}</span></span>
                  <span className="block text-xs text-slate-500 dark:text-zinc-400 truncate">{m.preview}</span>
                  <span className="mt-1.5 block"><Badge>{m.status}</Badge></span>
                </span>
              </button>
            </li>
          ))}
          {list.length === 0 && <li className="p-8 text-center text-sm text-slate-500">Nothing here.</li>}
        </ul>
      </section>

      {active ? (
        <section className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] flex flex-col">
          <header className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-[#D5E1E3] dark:border-[#22222C]">
            <div>
              <div className="font-semibold">{active.from}</div>
              <div className="text-xs text-slate-500 dark:text-zinc-400">{CHANNEL_LABEL[active.channel]} · {active.contact} · {active.time}</div>
            </div>
            <div className="flex items-center gap-2">
              {active.status !== "handled" && (
                <button onClick={markDone} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D5E1E3] dark:border-[#22222C] text-xs font-medium cursor-pointer hover:border-[#00E5D1]"><CheckCircle2 className="w-3.5 h-3.5" /> Mark handled</button>
              )}
              <Badge>{active.status}</Badge>
            </div>
          </header>
          {active.outcome && <div className="mx-5 mt-4 rounded-xl bg-[#00E5D1]/10 border border-[#00E5D1]/30 px-4 py-2.5 text-sm"><b>Result:</b> {active.outcome}</div>}
          <ol className="flex-1 p-5 space-y-3 overflow-y-auto">
            {active.transcript.map((t, i) => (
              <li key={i} className={`flex gap-2.5 ${t.who === "customer" ? "" : "flex-row-reverse text-end"}`}>
                <span className={`w-7 h-7 shrink-0 rounded-full flex items-center justify-center ${t.who === "customer" ? "bg-slate-200 dark:bg-[#1A1A22]" : "bg-[#00E5D1]/15 text-[#008A7E] dark:text-[#00E5D1]"}`}>
                  {t.who === "assistant" ? <Bot className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                </span>
                <div className={`max-w-[75%] rounded-2xl px-3.5 py-2.5 text-sm text-start ${t.who === "customer" ? "bg-slate-100 dark:bg-[#16161D]" : t.who === "you" ? "bg-[#00E5D1] text-[#070709]" : "bg-[#00E5D1]/10"}`}>
                  <div className="text-[10.5px] font-mono uppercase tracking-wide opacity-60 mb-0.5">{t.who === "assistant" ? "AI assistant" : t.who === "you" ? "You" : "Customer"}</div>
                  {t.text}
                </div>
              </li>
            ))}
          </ol>
          <form onSubmit={(e) => { e.preventDefault(); send(); }} className="p-4 border-t border-[#D5E1E3] dark:border-[#22222C] flex gap-2">
            <label htmlFor="reply" className="sr-only">Reply</label>
            <input id="reply" value={reply} onChange={(e) => setReply(e.target.value)} placeholder={active.channel === "review" ? "Write a public reply…" : active.channel === "call" ? "Send a text to this caller…" : "Write a reply…"} className="flex-1 rounded-xl border border-[#D5E1E3] dark:border-[#22222C] bg-transparent px-3.5 py-2 text-sm outline-none focus:border-[#00E5D1]" />
            <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#00E5D1] text-[#070709] text-sm font-semibold cursor-pointer"><Send className="w-4 h-4" /> Send</button>
          </form>
        </section>
      ) : (
        <div />
      )}
    </div>
  );
}
