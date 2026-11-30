"use client";

import { useState, useTransition } from "react";
import { Copy, KeyRound } from "lucide-react";
import { createApiKey, revokeApiKey } from "@/lib/actions/api-keys";

type Key = { id: string; name: string; prefix: string; created: string; lastUsed: string };

export function ApiKeyManager({ keys: initial }: { keys: Key[] }) {
  const [keys, setKeys] = useState(initial);
  const [name, setName] = useState("");
  const [created, setCreated] = useState<string | null>(null);
  const [pending, start] = useTransition();

  return (
    <div className="space-y-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          start(async () => {
            const res = await createApiKey(name);
            if ("key" in res && res.key) {
              setCreated(res.key);
              setKeys((k) => [{ id: crypto.randomUUID(), name, prefix: res.key!.slice(0, 12), created: "Just now", lastUsed: "Never" }, ...k]);
              setName("");
            }
          });
        }}
        className="flex flex-wrap gap-2"
      >
        <label htmlFor="key-name" className="sr-only">Key name</label>
        <input id="key-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Key name, e.g. Production website" className="flex-1 min-w-[240px] rounded-xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] px-3.5 py-2 text-sm outline-none focus:border-[#00E5D1]" />
        <button disabled={!name || pending} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#00E5D1] text-[#070709] text-sm font-semibold disabled:opacity-50 cursor-pointer"><KeyRound className="w-4 h-4" /> Create key</button>
      </form>
      {created && (
        <div role="status" className="rounded-xl border border-[#00E5D1]/50 bg-[#00E5D1]/10 p-4">
          <p className="text-sm font-medium">Copy your key now — you won’t see it again.</p>
          <div className="mt-2 flex items-center gap-2 font-mono text-sm bg-white dark:bg-[#070709] rounded-lg px-3 py-2 border border-[#D5E1E3] dark:border-[#22222C]">
            <span className="truncate flex-1">{created}</span>
            <button onClick={() => navigator.clipboard.writeText(created)} aria-label="Copy key" className="cursor-pointer"><Copy className="w-4 h-4" /></button>
          </div>
        </div>
      )}
      <ul className="divide-y divide-[#D5E1E3] dark:divide-[#22222C] rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12]">
        {keys.map((k) => (
          <li key={k.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
            <div className="flex-1 min-w-[200px]">
              <div className="text-sm font-medium">{k.name}</div>
              <div className="font-mono text-xs text-slate-500">{k.prefix}••••••••</div>
            </div>
            <div className="text-xs text-slate-500">Created {k.created} · used {k.lastUsed}</div>
            <button
              onClick={() => start(async () => { await revokeApiKey(k.id); setKeys((ks) => ks.filter((x) => x.id !== k.id)); })}
              className="text-xs text-red-600 dark:text-red-400 cursor-pointer"
            >
              Revoke
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
