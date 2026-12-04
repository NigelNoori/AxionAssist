"use client";

import { useRouter } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { OculonLogo } from "@/components/brand/OculonLogo";
import { PasswordForm } from "./PasswordForm";

type Result = { ok: true; demo?: boolean; message?: string } | { ok: false; error: string };

/** Shown instead of the dashboard/admin panel after an admin reset someone's password. */
export function ForcedPasswordChange({ action, signOut, name }: { action: (i: { current: string; next: string; confirm: string }) => Promise<Result>; signOut: () => Promise<void>; name: string }) {
  const router = useRouter();
  return (
    <main className="min-h-screen flex items-center justify-center px-4 bg-[#F3F6F7] dark:bg-[#08080B]">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-8"><OculonLogo size="md" /></div>
        <div className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] p-6">
          <div className="flex items-center gap-2 text-[#007A70] dark:text-[#00E5D1]"><ShieldCheck className="w-5 h-5" /><span className="text-sm font-semibold">Choose a new password</span></div>
          <p className="mt-2 mb-5 text-sm text-slate-600 dark:text-zinc-400">
            Hi {name.split(" ")[0]} — your password was reset by the Oculon team. Enter the temporary password you were given, then choose your own.
          </p>
          <PasswordForm action={action} submitLabel="Save my new password" onDone={() => router.refresh()} />
        </div>
        <form action={signOut} className="mt-4 text-center">
          <button className="text-xs text-slate-500 underline cursor-pointer">Sign out</button>
        </form>
      </div>
    </main>
  );
}
