"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Loader2, Mail } from "lucide-react";
import { signInWithEmail, signInWithProvider } from "@/lib/auth/actions";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.7Z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.3a12 12 0 0 0 0 10.8l4-3.1Z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9Z" />
    </svg>
  );
}

export function AuthForm({ callbackUrl = "/dashboard" }: { callbackUrl?: string }) {
  const [state, emailAction, pending] = useActionState(signInWithEmail, undefined);
  const btn =
    "w-full inline-flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#111116] text-sm font-medium hover:border-[#00E5D1] transition-colors cursor-pointer";

  return (
    <div>
      <h1 className="font-heading text-3xl font-semibold">Client login</h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">
        See your calls, chats, leads, bookings and reviews.
      </p>

      <div className="mt-8 space-y-3">
        <form action={signInWithProvider.bind(null, "google")}>
          <input type="hidden" name="callbackUrl" value={callbackUrl} />
          <button className={btn}><GoogleIcon /> Continue with Google</button>
        </form>
      </div>

      <div className="my-6 flex items-center gap-3 text-xs text-slate-500 dark:text-zinc-500">
        <span className="h-px flex-1 bg-[#D5E1E3] dark:bg-[#22222C]" /> or with email <span className="h-px flex-1 bg-[#D5E1E3] dark:bg-[#22222C]" />
      </div>

      <form action={emailAction} className="space-y-3">
        <input type="hidden" name="callbackUrl" value={callbackUrl} />
        <label className="block">
          <span className="text-sm font-medium">Email</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            className="mt-1.5 w-full rounded-xl bg-white dark:bg-[#0B0B10] border border-[#D5E1E3] dark:border-[#22222C] focus:border-[#008A7E] dark:focus:border-[#00E5D1] px-4 py-3 text-[15px] outline-none"
          />
        </label>
        {state?.error && <p role="alert" className="text-sm text-amber-600 dark:text-amber-400">{state.error}</p>}
        <button disabled={pending} className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#00E5D1] text-[#070709] text-sm font-semibold hover:bg-[#26F7E5] disabled:opacity-60 cursor-pointer">
          {pending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Mail className="w-4 h-4" />} Email me a magic link
        </button>
      </form>

      <p className="mt-6 text-sm text-slate-600 dark:text-zinc-400">
        Not a client yet? <Link href="/contact" className="font-medium text-[#008A7E] dark:text-[#00E5D1]">Book a free call</Link> ·{" "}
        <Link href="/forgot-password" className="hover:underline">Trouble signing in?</Link>
      </p>
      <p className="mt-3 text-xs text-slate-500 dark:text-zinc-500">
        Client accounts are created by Axion Assist. Use the email address we sent your invite to.
      </p>
    </div>
  );
}
