import Link from "next/link";
import { Shield } from "lucide-react";
import { AxionLogo } from "@/components/brand/AxionLogo";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { requireSuperadmin } from "@/lib/auth/session";

export const metadata = { title: { default: "Admin", template: "%s · Axion Admin" }, robots: { index: false } };

const NAV = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/users", label: "Users" },
  { href: "/admin/moderation", label: "Agents & projects" },
  { href: "/admin/leads", label: "Leads" },
  { href: "/admin/tickets", label: "Support tickets" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireSuperadmin();
  return (
    <div className="min-h-screen bg-[#F3F6F7] dark:bg-[#08080B]">
      <header className="sticky top-0 z-30 border-b border-[#D5E1E3] dark:border-[#22222C] bg-white/85 dark:bg-[#0B0B0F]/85 backdrop-blur-xl">
        <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center gap-6">
          <Link href="/admin" className="flex items-center gap-3"><AxionLogo size="sm" /><span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-red-500/15 text-red-600 dark:text-red-300 text-[11px] font-mono"><Shield className="w-3 h-3" /> ADMIN</span></Link>
          <nav aria-label="Admin" className="hidden md:flex gap-5 text-sm text-slate-600 dark:text-zinc-400">
            {NAV.map((n) => <Link key={n.href} href={n.href} className="hover:text-[#0B1215] dark:hover:text-white">{n.label}</Link>)}
          </nav>
          <div className="ml-auto flex items-center gap-3">
            <Link href="/dashboard" className="text-sm text-slate-600 dark:text-zinc-400">Back to app</Link>
            <ThemeToggle className="!w-9 !h-9" />
          </div>
        </div>
      </header>
      <main className="max-w-[1400px] mx-auto px-6 py-8">{children}</main>
    </div>
  );
}
