"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, Loader2, Mail } from "lucide-react";
import { requestPasswordReset, resetPasswordWithToken } from "@/lib/auth/reset-actions";
import { PasswordForm } from "./PasswordForm";

const input = "mt-1.5 w-full rounded-xl bg-white dark:bg-[#0B0B10] border border-[#D5E1E3] dark:border-[#22222C] focus:border-[#008A7E] dark:focus:border-[#00E5D1] px-4 py-3 text-[15px] outline-none";

export function ForgotPasswordForm({ backHref = "/login" }: { backHref?: string }) {
  const [sent, setSent] = useState<string | null>(null);
  const [err, setErr] = useState("");
  const [pending, start] = useTransition();
  if (sent)
    return (
      <div role="status" className="rounded-2xl border border-[#00A898]/40 bg-[#00E5D1]/8 p-6 text-center">
        <CheckCircle2 className="w-8 h-8 mx-auto text-[#007A70] dark:text-[#00E5D1]" />
        <p className="mt-3 text-sm">If <b>{sent}</b> has an account with a password, we’ve emailed a link to reset it. The link works for 1 hour.</p>
        <Link href={backHref} className="mt-4 inline-block text-sm font-medium text-[#007A70] dark:text-[#00E5D1]">Back to sign in</Link>
      </div>
    );
  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        const email = String(new FormData(e.currentTarget).get("email") ?? "");
        start(async () => {
          const r = await requestPasswordReset({ email });
          if (!r.ok) return setErr(r.error);
          setSent(email);
        });
      }}
    >
      <label className="block"><span className="text-sm font-medium">Email</span><input name="email" type="email" required autoComplete="email" className={input} /></label>
      {err && <p role="alert" className="text-sm text-rose-600 dark:text-rose-400">{err}</p>}
      <button disabled={pending} className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#00E5D1] text-[#070709] text-sm font-semibold cursor-pointer disabled:opacity-60">
        {pending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Mail className="w-4 h-4" />} Email me a reset link
      </button>
    </form>
  );
}

export function ResetPasswordForm({ token }: { token: string }) {
  const router = useRouter();
  return (
    <PasswordForm
      hasPassword={false}
      submitLabel="Save new password"
      action={async ({ next, confirm }) => {
        const r = await resetPasswordWithToken({ token, next, confirm });
        if (r.ok) setTimeout(() => router.push(r.redirectTo ?? "/login"), 1200);
        return r.ok ? { ok: true, demo: r.demo, message: "Password saved. Taking you to sign in…" } : r;
      }}
    />
  );
}
