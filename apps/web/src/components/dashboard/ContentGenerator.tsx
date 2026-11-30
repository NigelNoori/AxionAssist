"use client";

import { useState } from "react";
import { Copy, Loader2, Sparkles } from "lucide-react";
import { Markdown } from "./Markdown";

const KINDS = [
  { id: "social", label: "Social posts" },
  { id: "email", label: "Email" },
  { id: "blog", label: "Blog outline" },
  { id: "ad", label: "Ads" },
  { id: "landing", label: "Landing copy" },
] as const;

export function ContentGenerator() {
  const [kind, setKind] = useState<(typeof KINDS)[number]["id"]>("social");
  const [tone, setTone] = useState("professional");
  const [topic, setTopic] = useState("");
  const [out, setOut] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function run(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind, tone, topic }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setOut(data.text);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Generation failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid lg:grid-cols-2 gap-5">
      <form onSubmit={run} className="space-y-4">
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Content type">
          {KINDS.map((k) => (
            <button type="button" role="radio" aria-checked={kind === k.id} key={k.id} onClick={() => setKind(k.id)} className={`px-3 py-1.5 rounded-full text-sm border cursor-pointer ${kind === k.id ? "border-[#00E5D1] bg-[#00E5D1]/12" : "border-[#D5E1E3] dark:border-[#22222C]"}`}>
              {k.label}
            </button>
          ))}
        </div>
        <label className="block text-sm">What’s it about?
          <textarea value={topic} onChange={(e) => setTopic(e.target.value)} rows={4} placeholder="Launch of our AI lead-qualifier agent for law firms…" className="mt-1.5 w-full rounded-xl border border-[#D5E1E3] dark:border-[#22222C] bg-transparent px-3.5 py-2.5 outline-none focus:border-[#00E5D1]" />
        </label>
        <label className="block text-sm">Tone
          <select value={tone} onChange={(e) => setTone(e.target.value)} className="mt-1.5 w-full rounded-xl border border-[#D5E1E3] dark:border-[#22222C] bg-transparent px-3.5 py-2.5 outline-none focus:border-[#00E5D1]">
            {["professional", "friendly", "bold", "playful"].map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        {error && <p role="alert" className="text-sm text-amber-600 dark:text-amber-400">{error}</p>}
        <button disabled={busy || topic.length < 3} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00E5D1] text-[#070709] text-sm font-semibold disabled:opacity-50 cursor-pointer">
          {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />} Generate
        </button>
      </form>
      <div className="rounded-xl border border-[#D5E1E3] dark:border-[#22222C] p-4 min-h-[240px] relative">
        {out ? (
          <>
            <button onClick={() => navigator.clipboard.writeText(out)} aria-label="Copy" className="absolute top-3 right-3 text-slate-500 hover:text-[#00E5D1] cursor-pointer"><Copy className="w-4 h-4" /></button>
            <Markdown>{out}</Markdown>
          </>
        ) : (
          <p className="text-sm text-slate-500 dark:text-zinc-500">Generated content appears here. Edit it, then schedule it to a campaign.</p>
        )}
      </div>
    </div>
  );
}
