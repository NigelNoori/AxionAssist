"use client";

import { useActionState, useState } from "react";
import { Eye, EyeOff, Loader2, Lock } from "lucide-react";
import { adminLogin } from "@/lib/admin/actions";

const input = "mt-1.5 w-full rounded-xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] px-3.5 py-2.5 text-sm outline-none focus:border-[#00E5D1]";

export function AdminLoginForm() {
  const [state, action, pending] = useActionState(adminLogin, undefined);
  const [show, setShow] = useState(false);
  return (
    <form action={action} className="space-y-4">
      <div>
        <label htmlFor="email" className="text-sm font-medium">Email</label>
        <input id="email" name="email" type="email" autoComplete="username" required className={input} />
      </div>
      <div>
        <label htmlFor="password" className="text-sm font-medium">Password</label>
        <div className="relative">
          <input id="password" name="password" type={show ? "text" : "password"} autoComplete="current-password" required className={`${input} pr-10`} />
          <button type="button" onClick={() => setShow((v) => !v)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-2 top-1/2 -translate-y-[calc(50%-3px)] w-8 h-8 flex items-center justify-center text-slate-400 cursor-pointer">
            {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>
      <div className="-mt-1 text-right"><a href="/forgot-password" className="text-xs text-[#008A7E] dark:text-[#00E5D1] hover:underline">Forgot password?</a></div>
      {state?.error && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{state.error}</p>}
      <button disabled={pending} className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#00E5D1] text-[#070709] text-sm font-semibold cursor-pointer disabled:opacity-60">
        {pending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />} Sign in to admin
      </button>
    </form>
  );
}
