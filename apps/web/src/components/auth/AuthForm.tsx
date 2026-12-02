"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Eye, EyeOff, KeyRound, Loader2, Mail } from "lucide-react";
import { signInWithEmail, signInWithPassword, signInWithProvider } from "@/lib/auth/actions";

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
  const [pwState, passwordAction, pwPending] = useActionState(signInWithPassword, undefined);
  const [mode, setMode] = useState<"password" | "email">("password");
  const [show, setShow] = useState(false);
  const [login, setLogin] = useState("");
  const input =
    "mt-1.5 w-full rounded-xl bg-white dark:bg-[#0B0B10] border border-[#D5E1E3] dark:border-[#22222C] focus:border-[#008A7E] dark:focus:border-[#00E5D1] px-4 py-3 text-[15px] outline-none";
  const tab = (m: "password" | "email") =>
    `flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium cursor-pointer ${
      mode === m ? "bg-white dark:bg-[#16161D] shadow-sm text-[#0B1215] dark:text-white" : "text-slate-500 dark:text-zinc-400"
    }`;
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
        <span className="h-px flex-1 bg-[#D5E1E3] dark:bg-[#22222C]" /> or <span className="h-px flex-1 bg-[#D5E1E3] dark:bg-[#22222C]" />
      </div>

      <div role="tablist" aria-label="Sign-in method" className="mb-4 flex gap-1 rounded-xl bg-slate-100 dark:bg-[#0D0D12] border border-[#D5E1E3] dark:border-[#22222C] p-1">
        <button type="button" role="tab" aria-selected={mode === "password"} onClick={() => setMode("password")} className={tab("password")}>
          <KeyRound className="w-3.5 h-3.5" /> Username & password
        </button>
        <button type="button" role="tab" aria-selected={mode === "email"} onClick={() => setMode("email")} className={tab("email")}>
          <Mail className="w-3.5 h-3.5" /> Email link
        </button>
      </div>

      {mode === "password" ? (
        <form action={passwordAction} className="space-y-3">
          <input type="hidden" name="callbackUrl" value={callbackUrl} />
          <label className="block">
            <span className="text-sm font-medium">Username or email</span>
            <input name="login" value={login} onChange={(e) => setLogin(e.target.value)} required autoComplete="username" autoCapitalize="none" spellCheck={false} className={input} />
          </label>
          <label className="block">
            <span className="text-sm font-medium">Password</span>
            <span className="relative block">
              <input name="password" type={show ? "text" : "password"} required autoComplete="current-password" className={`${input} pr-11`} />
              <button type="button" onClick={() => setShow((v) => !v)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-2 top-1/2 -translate-y-[calc(50%-3px)] w-8 h-8 flex items-center justify-center text-slate-400 cursor-pointer">
                {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </span>
          </label>
          {pwState?.error && <p role="alert" className="text-sm text-amber-600 dark:text-amber-400">{pwState.error}</p>}
          <button disabled={pwPending} className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#00E5D1] text-[#070709] text-sm font-semibold hover:bg-[#26F7E5] disabled:opacity-60 cursor-pointer">
            {pwPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <KeyRound className="w-4 h-4" />} Sign in
          </button>
        </form>
      ) : (
        <form action={emailAction} className="space-y-3">
          <input type="hidden" name="callbackUrl" value={callbackUrl} />
          <label className="block">
            <span className="text-sm font-medium">Email</span>
            <input name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={input} />
          </label>
          {state?.error && <p role="alert" className="text-sm text-amber-600 dark:text-amber-400">{state.error}</p>}
          <button disabled={pending} className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#00E5D1] text-[#070709] text-sm font-semibold hover:bg-[#26F7E5] disabled:opacity-60 cursor-pointer">
            {pending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Mail className="w-4 h-4" />} Email me a sign-in link
          </button>
        </form>
      )}

      <p className="mt-6 text-sm text-slate-600 dark:text-zinc-400">
        Not a client yet? <Link href="/contact" className="font-medium text-[#008A7E] dark:text-[#00E5D1]">Book a free call</Link> ·{" "}
        <Link href="/forgot-password" className="hover:underline">Trouble signing in?</Link>
      </p>
      <p className="mt-3 text-xs text-slate-500 dark:text-zinc-500">
        Client accounts are created by Axion Assist. Your username and password come with your welcome email.
      </p>
    </div>
  );
}
