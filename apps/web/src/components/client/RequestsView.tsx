"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Badge } from "@/components/dashboard/ui";
import type { REQUESTS } from "@/lib/demo-data";

type Req = (typeof REQUESTS)[number];
const input = "w-full rounded-lg border border-[#D5E1E3] dark:border-[#22222C] bg-transparent px-3 py-2 text-sm outline-none focus:border-[#00E5D1]";

export function RequestsView({ initial }: { initial: Req[] }) {
  const [reqs, setReqs] = useState(initial);
  const [type, setType] = useState("Website change");
  const [subject, setSubject] = useState("");
  const [details, setDetails] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div className="grid lg:grid-cols-[1fr_1.3fr] gap-6">
      <form
        id="new"
        onSubmit={(e) => {
          e.preventDefault();
          if (!subject.trim()) return;
          setReqs((r) => [{ id: `R-${1045 + r.length}`, type, subject: subject.trim(), status: "open", updated: "Just now" }, ...r]);
          setSubject("");
          setDetails("");
          setSent(true);
          setTimeout(() => setSent(false), 2500);
        }}
        className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] p-5 space-y-3 h-fit"
      >
        <h2 className="font-semibold">New request</h2>
        <div>
          <label htmlFor="rtype" className="text-xs font-medium">What is it about?</label>
          <select id="rtype" value={type} onChange={(e) => setType(e.target.value)} className={`${input} mt-1`}>
            <option>Website change</option>
            <option>Assistant</option>
            <option>Reviews</option>
            <option>Billing</option>
            <option>Question</option>
            <option>Something is broken</option>
          </select>
        </div>
        <div>
          <label htmlFor="rsub" className="text-xs font-medium">Short summary</label>
          <input id="rsub" required value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="e.g. Add our new holiday hours" className={`${input} mt-1`} />
        </div>
        <div>
          <label htmlFor="rdet" className="text-xs font-medium">Details (optional)</label>
          <textarea id="rdet" rows={4} value={details} onChange={(e) => setDetails(e.target.value)} className={`${input} mt-1`} />
        </div>
        <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#00E5D1] text-[#070709] text-sm font-semibold cursor-pointer"><Send className="w-4 h-4" /> Send to Oculon team</button>
        {sent && <p className="text-sm text-[#007A70] dark:text-[#00E5D1]">Got it! We usually reply within 1 business day.</p>}
      </form>

      <section className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12]">
        <h2 className="px-5 py-4 border-b border-[#D5E1E3] dark:border-[#22222C] text-sm font-semibold">Your requests</h2>
        <ul className="divide-y divide-[#D5E1E3] dark:divide-[#22222C]">
          {reqs.map((r) => (
            <li key={r.id} className="px-5 py-3.5 flex items-center gap-3">
              <div className="min-w-0 flex-1">
                <div className="text-sm font-medium truncate">{r.subject}</div>
                <div className="text-xs text-slate-500 dark:text-zinc-400">{r.id} · {r.type} · {r.updated}</div>
              </div>
              <Badge tone={r.status === "done" || r.status === "answered" ? "active" : r.status === "in progress" ? "running" : "new"}>{r.status}</Badge>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
