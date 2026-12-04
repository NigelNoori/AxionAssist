"use client";

import { useState, useTransition } from "react";
import { Check, Copy, KeyRound, Loader2, Mail, X } from "lucide-react";
import { changeUserEmail, resetUserPassword } from "@/lib/admin/account-actions";

const btn = "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#D5E1E3] dark:border-[#22222C] text-xs font-medium cursor-pointer hover:border-[#00A898] disabled:opacity-50";

/** Ni Admin's buttons on a login row: reset password (shows a temporary one once) and change email. */
export function AccountActions({ userId, name, email, allowReset = true }: { userId: string; name: string; email: string; allowReset?: boolean }) {
  const [pending, start] = useTransition();
  const [temp, setTemp] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [editing, setEditing] = useState(false);
  const [current, setCurrent] = useState(email);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  return (
    <div className="space-y-2 whitespace-normal">
      {editing ? (
        <form
          className="flex flex-wrap items-center gap-1.5"
          onSubmit={(e) => {
            e.preventDefault();
            const next = String(new FormData(e.currentTarget).get("email") ?? "");
            start(async () => {
              const r = await changeUserEmail({ userId, email: next });
              if (!r.ok) return setMsg({ ok: false, text: r.error });
              setCurrent(next.toLowerCase());
              setEditing(false);
              setMsg({ ok: true, text: r.demo ? "Email changed (demo — not stored)." : `Email changed. ${name} must sign in again with the new email.` });
            });
          }}
        >
          <label className="sr-only" htmlFor={`em-${userId}`}>New email for {name}</label>
          <input id={`em-${userId}`} name="email" type="email" required defaultValue={current} className="w-56 rounded-lg border border-[#D5E1E3] dark:border-[#22222C] bg-transparent px-2.5 py-1 text-xs outline-none focus:border-[#00E5D1]" />
          <button disabled={pending} className={btn}><Check className="w-3.5 h-3.5" /> Save</button>
          <button type="button" onClick={() => setEditing(false)} className={btn}><X className="w-3.5 h-3.5" /> Cancel</button>
        </form>
      ) : (
        <div className="flex flex-wrap gap-1.5">
          {allowReset && (
            <button
              disabled={pending}
              className={btn}
              onClick={() => {
                if (!confirm(`Reset ${name}'s password? They'll be signed out everywhere and must choose a new password at next sign-in.`)) return;
                start(async () => {
                  const r = await resetUserPassword({ userId });
                  if (!r.ok) return setMsg({ ok: false, text: r.error });
                  setTemp(r.tempPassword ?? null);
                  setMsg(r.demo ? { ok: true, text: "Demo — this temporary password isn’t stored in the preview." } : null);
                });
              }}
            >
              {pending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <KeyRound className="w-3.5 h-3.5" />} Reset password
            </button>
          )}
          <button disabled={pending} className={btn} onClick={() => { setEditing(true); setMsg(null); }}>
            <Mail className="w-3.5 h-3.5" /> Change email
          </button>
        </div>
      )}
      {temp && (
        <div role="status" className="w-72 max-w-full whitespace-normal rounded-lg border border-amber-400/50 bg-amber-400/10 p-2.5 text-xs">
          <div>Temporary password for <b>{name}</b>, shown only once. Give it to them privately (by phone, not email).</div>
          <div className="mt-1.5 flex items-center gap-2">
            <code className="font-mono text-sm font-semibold select-all">{temp}</code>
            <button
              type="button"
              className={btn}
              onClick={async () => { try { await navigator.clipboard.writeText(temp); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {} }}
            >
              <Copy className="w-3.5 h-3.5" /> {copied ? "Copied" : "Copy"}
            </button>
            <button type="button" className={btn} onClick={() => setTemp(null)}>Done</button>
          </div>
        </div>
      )}
      {msg && <p role={msg.ok ? "status" : "alert"} className={`text-xs ${msg.ok ? "text-[#007A70] dark:text-[#00E5D1]" : "text-rose-600 dark:text-rose-400"}`}>{msg.text}</p>}
    </div>
  );
}
