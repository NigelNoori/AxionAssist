"use client";

import { useState } from "react";
import { CalendarPlus, Video } from "lucide-react";
import type { MEETINGS } from "@/lib/demo-data";

type Meeting = (typeof MEETINGS)[number];
const input = "mt-1 w-full rounded-lg border border-[#D5E1E3] dark:border-[#22222C] bg-transparent px-3 py-2 text-sm outline-none focus:border-[#00E5D1]";

export function MeetingsView({ initial, me }: { initial: Meeting[]; me: string }) {
  const [list, setList] = useState(initial);
  const [form, setForm] = useState({ title: "Discovery call", with: "", date: "", time: "", type: "Video" });
  const [ok, setOk] = useState(false);
  return (
    <div className="grid lg:grid-cols-[1fr_1.4fr] gap-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!form.with || !form.date || !form.time) return;
          const when = `${new Date(form.date + "T12:00").toLocaleDateString("en-CA", { weekday: "short", month: "short", day: "numeric" })} · ${form.time}`;
          setList((l) => [{ id: `mt${Date.now()}`, title: form.title, with: form.with, when, type: form.type, owner: me }, ...l]);
          setForm((f) => ({ ...f, with: "", date: "", time: "" }));
          setOk(true);
          setTimeout(() => setOk(false), 2500);
        }}
        className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] p-5 space-y-3 h-fit"
      >
        <h2 className="font-semibold flex items-center gap-2"><CalendarPlus className="w-4 h-4" /> Schedule a meeting</h2>
        <label className="block text-xs font-medium">Type
          <select className={input} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}>
            <option>Discovery call</option><option>Website review</option><option>Assistant training session</option><option>Monthly check-in</option><option>Proposal walkthrough</option>
          </select>
        </label>
        <label className="block text-xs font-medium">With (client or lead)<input required className={input} value={form.with} onChange={(e) => setForm({ ...form, with: e.target.value })} placeholder="e.g. Crowfoot Physio (Ben T.)" /></label>
        <div className="grid grid-cols-2 gap-2">
          <label className="block text-xs font-medium">Date<input required type="date" className={input} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></label>
          <label className="block text-xs font-medium">Time<input required type="time" className={input} value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} /></label>
        </div>
        <label className="block text-xs font-medium">Where
          <select className={input} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}><option>Video</option><option>Phone</option><option>In person</option></select>
        </label>
        <button className="px-4 py-2 rounded-xl bg-[#00E5D1] text-[#070709] text-sm font-semibold cursor-pointer">Schedule & send invite</button>
        {ok && <p className="text-sm text-[#008A7E] dark:text-[#00E5D1]">Scheduled. A calendar invite goes to the client.</p>}
      </form>
      <section className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12]">
        <h2 className="px-5 py-4 border-b border-[#D5E1E3] dark:border-[#22222C] text-sm font-semibold">Upcoming</h2>
        <ul className="divide-y divide-[#D5E1E3] dark:divide-[#22222C]">
          {list.map((m) => (
            <li key={m.id} className="px-5 py-3.5 flex items-center gap-3 text-sm">
              <span className="w-9 h-9 rounded-lg bg-[#00E5D1]/12 text-[#008A7E] dark:text-[#00E5D1] flex items-center justify-center"><Video className="w-4 h-4" /></span>
              <div className="flex-1 min-w-0"><div className="font-medium truncate">{m.title} — {m.with}</div><div className="text-xs text-slate-500 dark:text-zinc-400">{m.when} · {m.type} · {m.owner}</div></div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
