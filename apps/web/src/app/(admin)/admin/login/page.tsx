import Link from "next/link";
import { redirect } from "next/navigation";
import { Shield } from "lucide-react";
import { OculonLogo } from "@/components/brand/OculonLogo";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { getAdmin } from "@/lib/admin/session";

export const metadata = { title: "Admin sign in" };
export const dynamic = "force-dynamic";

export default async function AdminLoginPage({ searchParams }: { searchParams: Promise<{ reset?: string }> }) {
  const { reset } = await searchParams;
  if (await getAdmin()) redirect("/admin");
  return (
    <main className="relative min-h-screen flex items-center justify-center px-4 bg-[#F3F6F7] dark:bg-[#08080B]">
      <LanguageSwitcher className="absolute top-5 end-5" />
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center text-center mb-8">
          <OculonLogo size="md" />
          <span className="mt-5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-500/12 text-red-600 dark:text-red-300 text-[11px] font-mono"><Shield className="w-3 h-3" /> OCULON TEAM ONLY</span>
          <h1 className="mt-3 font-heading text-2xl font-semibold">Admin sign in</h1>
        </div>
        {reset && <p role="status" className="mb-4 rounded-xl border border-[#00A898]/40 bg-[#00E5D1]/10 px-4 py-3 text-sm">Your password has been reset. Sign in with the new one.</p>}
        <div className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] p-6">
          <AdminLoginForm />
        </div>
        <p className="mt-6 text-center text-xs text-slate-500 dark:text-zinc-500">
          Are you a client? <Link href="/login" className="text-[#007A70] dark:text-[#00E5D1]">Sign in to your dashboard</Link>
        </p>
      </div>
    </main>
  );
}
