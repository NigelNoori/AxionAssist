"use client";

import { useState } from "react";
import { Plus, Trash2, Upload } from "lucide-react";
import type { BUSINESS_INFO } from "@/lib/demo-data";

type Info = typeof BUSINESS_INFO;
const input = "w-full rounded-lg border border-[#D5E1E3] dark:border-[#22222C] bg-transparent px-3 py-2 text-sm outline-none focus:border-[#00E5D1]";
const card = "rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] p-5";

export function BusinessInfoForm({ initial }: { initial: Info }) {
  const [info, setInfo] = useState(initial);
  const [saved, setSaved] = useState(false);
  const set = <K extends keyof Info>(k: K, v: Info[K]) => setInfo((i) => ({ ...i, [k]: v }));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSaved(true);
        setTimeout(() => setSaved(false), 2200);
      }}
      className="space-y-6"
    >
      <div className="grid lg:grid-cols-2 gap-6">
        <section className={card}>
          <h2 className="font-semibold text-sm mb-3">Business hours</h2>
          <div className="space-y-2">
            {info.hours.map((h, i) => (
              <div key={i} className="grid grid-cols-[110px_1fr] gap-2">
                <input aria-label="Days" className={input} value={h.day} onChange={(e) => set("hours", info.hours.map((x, j) => (j === i ? { ...x, day: e.target.value } : x)))} />
                <input aria-label={`Hours for ${h.day}`} className={input} value={h.time} onChange={(e) => set("hours", info.hours.map((x, j) => (j === i ? { ...x, time: e.target.value } : x)))} />
              </div>
            ))}
          </div>
          <label htmlFor="area" className="block mt-4 text-sm font-semibold">Service area</label>
          <input id="area" className={`${input} mt-2`} value={info.serviceArea} onChange={(e) => set("serviceArea", e.target.value)} />
        </section>

        <section className={card}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-sm">Services & prices</h2>
            <button type="button" onClick={() => set("services", [...info.services, { name: "", price: "" }])} className="inline-flex items-center gap-1 text-xs font-medium text-[#007A70] dark:text-[#00E5D1] cursor-pointer"><Plus className="w-3.5 h-3.5" /> Add</button>
          </div>
          <div className="space-y-2">
            {info.services.map((s, i) => (
              <div key={i} className="grid grid-cols-[1fr_1fr_auto] gap-2">
                <input aria-label="Service" placeholder="Service" className={input} value={s.name} onChange={(e) => set("services", info.services.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))} />
                <input aria-label="Price" placeholder="Price or range" className={input} value={s.price} onChange={(e) => set("services", info.services.map((x, j) => (j === i ? { ...x, price: e.target.value } : x)))} />
                <button type="button" aria-label={`Remove ${s.name || "service"}`} onClick={() => set("services", info.services.filter((_, j) => j !== i))} className="w-9 flex items-center justify-center text-slate-400 hover:text-red-500 cursor-pointer"><Trash2 className="w-4 h-4" /></button>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className={card}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-sm">Common questions</h2>
          <button type="button" onClick={() => set("faqs", [...info.faqs, { q: "", a: "" }])} className="inline-flex items-center gap-1 text-xs font-medium text-[#007A70] dark:text-[#00E5D1] cursor-pointer"><Plus className="w-3.5 h-3.5" /> Add question</button>
        </div>
        <div className="space-y-3">
          {info.faqs.map((f, i) => (
            <div key={i} className="grid md:grid-cols-[1fr_1.4fr_auto] gap-2">
              <input aria-label="Question" placeholder="Question" className={input} value={f.q} onChange={(e) => set("faqs", info.faqs.map((x, j) => (j === i ? { ...x, q: e.target.value } : x)))} />
              <input aria-label="Answer" placeholder="Answer" className={input} value={f.a} onChange={(e) => set("faqs", info.faqs.map((x, j) => (j === i ? { ...x, a: e.target.value } : x)))} />
              <button type="button" aria-label="Remove question" onClick={() => set("faqs", info.faqs.filter((_, j) => j !== i))} className="w-9 flex items-center justify-center text-slate-400 hover:text-red-500 cursor-pointer"><Trash2 className="w-4 h-4" /></button>
            </div>
          ))}
        </div>
      </section>

      <section className={card}>
        <h2 className="font-semibold text-sm">Files for your assistant</h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">Price lists, menus, policies — PDF or Word. Your assistant reads these to answer customers.</p>
        <label className="mt-3 flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#D5E1E3] dark:border-[#2A2A38] py-8 text-sm text-slate-500 cursor-pointer hover:border-[#00E5D1]">
          <Upload className="w-4 h-4" /> Choose files to upload
          <input type="file" multiple className="sr-only" />
        </label>
      </section>

      <div className="flex items-center gap-3">
        <button className="px-5 py-2.5 rounded-xl bg-[#00E5D1] text-[#070709] text-sm font-semibold cursor-pointer">Save changes</button>
        {saved && <span className="text-sm text-[#007A70] dark:text-[#00E5D1]">Saved — your assistants now use the new info.</span>}
      </div>
    </form>
  );
}
