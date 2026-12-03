"use client";

import { useState, useTransition } from "react";
import { Eye, EyeOff, KeyRound, Loader2 } from "lucide-react";
import { PASSWORD_RULES } from "@/lib/auth/password-policy";

type Result = { ok: true; demo?: boolean; message?: string } | { ok: false; error: string };
const field = "mt-1 w-full rounded-xl border border-[#D5E1E3] dark:border-[#22222C] bg-transparent px-3.5 py-2 pr-10 text-sm outline-none focus:border-[#00E5D1]";

/** Change-password form used by clients and admins. `hasPassword=false` = first password (no current one). */
export function PasswordForm({ action, hasPassword = true, onDone, submitLabel }: { action: (i: { current: string; next: string; confirm: string }) => Promise<Result>; hasPassword?: boolean; onDone?: () => void; submitLabel?: string }) {
  const [show, setShow] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();
  const type = show ? "text" : "password";
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const f = new FormData(form);
        start(async () => {
          const r = await action({ current: String(f.get("current") ?? ""), next: String(f.get("next") ?? ""), confirm: String(f.get("confirm") ?? "") });
          if (!r.ok) return setMsg({ ok: false, text: r.error });
          form.reset();
          setMsg({ ok: true, text: r.demo ? "Password changed (demo — nothing is stored in the preview)." : r.message ?? "Password changed." });
          onDone?.();
        });
      }}
      className="space-y-3"
    >
      {hasPassword && (
        <label className="block text-sm">Current password
          <input name="current" type={type} required autoComplete="current-password" className={field} />
        </label>
      )}
      <label className="block text-sm relative">New password
        <input name="next" type={type} required minLength={12} autoComplete="new-password" className={field} aria-describedby="pw-rules" />
        <button type="button" onClick={() => setShow((v) => !v)} aria-label={show ? "Hide passwords" : "Show passwords"} className="absolute right-2 bottom-1.5 w-7 h-7 flex items-center justify-center text-slate-400 cursor-pointer">
          {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </label>
      <label className="block text-sm">Confirm new password
        <input name="confirm" type={type} required minLength={12} autoComplete="new-password" className={field} />
      </label>
      <p id="pw-rules" className="text-xs text-slate-500 dark:text-zinc-400">{PASSWORD_RULES}</p>
      {msg && <p role={msg.ok ? "status" : "alert"} className={`text-sm ${msg.ok ? "text-[#008A7E] dark:text-[#00E5D1]" : "text-rose-600 dark:text-rose-400"}`}>{msg.text}</p>}
      <button disabled={pending} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#00E5D1] text-[#070709] text-sm font-semibold cursor-pointer disabled:opacity-60">
        {pending ? <Loader2 className="w-4 h-4 animate-spin" /> : <KeyRound className="w-4 h-4" />} {submitLabel ?? (hasPassword ? "Change password" : "Set password")}
      </button>
    </form>
  );
}
