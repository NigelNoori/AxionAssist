"use client";

import { useState, useTransition } from "react";
import { Loader2 } from "lucide-react";
import { updateMyBusiness, updateMyNotifications, updateMyProfile } from "@/lib/actions/account";
import { NOTIFICATIONS } from "@/lib/account-shared";

const field = "mt-1 w-full rounded-xl border border-[#D5E1E3] dark:border-[#22222C] bg-transparent px-3.5 py-2 text-sm outline-none focus:border-[#00E5D1] disabled:opacity-60";
type Result = { ok: true; demo?: boolean } | { ok: false; error: string };

function useSave() {
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();
  const save = (fn: () => Promise<Result>) =>
    start(async () => {
      const r = await fn();
      setMsg(r.ok ? { ok: true, text: r.demo ? "Saved (demo — the preview doesn’t store changes)." : "Saved." } : { ok: false, text: r.error });
    });
  const status = msg && <p role={msg.ok ? "status" : "alert"} className={`text-sm ${msg.ok ? "text-[#007A70] dark:text-[#00E5D1]" : "text-rose-600 dark:text-rose-400"}`}>{msg.text}</p>;
  const button = (label = "Save") => (
    <button disabled={pending} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#00E5D1] text-[#070709] text-sm font-semibold cursor-pointer disabled:opacity-60">
      {pending && <Loader2 className="w-4 h-4 animate-spin" />} {label}
    </button>
  );
  return { save, status, button };
}

export function ProfileForm({ name, email, alertPhone }: { name: string; email: string; alertPhone?: string | null }) {
  const { save, status, button } = useSave();
  return (
    <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); save(() => updateMyProfile({ name: String(f.get("name")), alertPhone: String(f.get("alertPhone") ?? "") })); }}>
      <label className="block text-sm">Name<input name="name" defaultValue={name} required autoComplete="name" className={field} /></label>
      <label className="block text-sm">Email (used to sign in)<input defaultValue={email} disabled className={field} /></label>
      <p className="-mt-1 text-xs text-slate-500 dark:text-zinc-400">To change your sign-in email, send us a request — we confirm it’s you first.</p>
      <label className="block text-sm">Mobile for urgent alerts<input name="alertPhone" type="tel" defaultValue={alertPhone ?? ""} placeholder="(403) 555-0000" autoComplete="tel" className={field} /></label>
      {status}
      {button()}
    </form>
  );
}

export function BusinessForm({ name, phone, address, canEdit }: { name: string; phone?: string | null; address?: string | null; canEdit: boolean }) {
  const { save, status, button } = useSave();
  return (
    <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); save(() => updateMyBusiness({ name: String(f.get("name")), phone: String(f.get("phone") ?? ""), address: String(f.get("address") ?? "") })); }}>
      <label className="block text-sm">Business name<input name="name" defaultValue={name} required disabled={!canEdit} className={field} /></label>
      <label className="block text-sm">Main phone<input name="phone" type="tel" defaultValue={phone ?? ""} disabled={!canEdit} className={field} /></label>
      <label className="block text-sm">Address<input name="address" defaultValue={address ?? ""} disabled={!canEdit} className={field} /></label>
      {!canEdit && <p className="text-xs text-slate-500 dark:text-zinc-400">Only the business owner can change these.</p>}
      {status}
      {canEdit && button()}
    </form>
  );
}

export function AlertsForm({ prefs }: { prefs?: Record<string, boolean> | null }) {
  const { save, status, button } = useSave();
  return (
    <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); save(() => updateMyNotifications(Object.fromEntries(NOTIFICATIONS.map((n) => [n.key, f.get(n.key) === "on"])))); }}>
      <ul className="space-y-3 text-sm">
        {NOTIFICATIONS.map((n) => (
          <li key={n.key}>
            <label className="flex items-center justify-between gap-4 cursor-pointer">
              <span>{n.label}</span>
              <input type="checkbox" name={n.key} defaultChecked={prefs?.[n.key] ?? n.default} className="w-4 h-4 accent-[#00A898]" />
            </label>
          </li>
        ))}
      </ul>
      {status}
      {button("Save alerts")}
    </form>
  );
}
