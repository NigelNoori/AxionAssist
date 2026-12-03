"use client";

import { useState, useTransition } from "react";
import { Loader2 } from "lucide-react";
import { updateMyAdminName } from "@/lib/admin/account-actions";
import { adminLabel } from "@/lib/admin/roles";

export function AdminNameForm({ name, email }: { name: string; email: string }) {
  const [value, setValue] = useState(name);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();
  const field = "mt-1 w-full rounded-xl border border-[#D5E1E3] dark:border-[#22222C] bg-transparent px-3.5 py-2 text-sm outline-none focus:border-[#00E5D1] disabled:opacity-60";
  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        start(async () => {
          const r = await updateMyAdminName({ name: value });
          setMsg(r.ok ? { ok: true, text: r.demo ? "Saved (demo — not stored in the preview)." : "Saved." } : { ok: false, text: r.error });
        });
      }}
    >
      <label className="block text-sm">First name<input value={value} onChange={(e) => setValue(e.target.value)} required className={field} /></label>
      <p className="-mt-1 text-xs text-slate-500 dark:text-zinc-400">Shown in the panel as <b>{adminLabel(value || "?")}</b>.</p>
      <label className="block text-sm">Sign-in email<input value={email} disabled className={field} /></label>
      {msg && <p role={msg.ok ? "status" : "alert"} className={`text-sm ${msg.ok ? "text-[#008A7E] dark:text-[#00E5D1]" : "text-rose-600 dark:text-rose-400"}`}>{msg.text}</p>}
      <button disabled={pending} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#00E5D1] text-[#070709] text-sm font-semibold cursor-pointer disabled:opacity-60">
        {pending && <Loader2 className="w-4 h-4 animate-spin" />} Save
      </button>
    </form>
  );
}
