import Link from "next/link";
import { OculonLogo, OculonMark } from "@/components/brand/OculonLogo";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <aside className="relative hidden lg:flex flex-col justify-between p-12 overflow-hidden bg-[#070709] text-white">
        <div aria-hidden="true" className="absolute inset-0 bg-architectural-grid opacity-60 [--grid-line:rgba(255,255,255,0.04)]" />
        <div aria-hidden="true" className="absolute -bottom-40 -start-20 w-[700px] h-[700px] amber-glow-radial [--radial-glow-1:rgba(0,229,209,0.22)]" />
        <Link href="/" className="relative dark"><OculonLogo /></Link>
        <div className="relative">
          <div className="dark animate-[pulse_6s_ease-in-out_infinite]"><OculonMark size={90} /></div>
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-[#00E5D1]">Vision in Motion. Intelligence at Work.</p>
          <h2 className="mt-4 font-heading text-4xl font-semibold leading-tight max-w-md">
            Every call, chat, lead and review — in one place.
          </h2>
          <p className="mt-4 text-zinc-400 max-w-md">Your Oculon Studio dashboard shows what your AI assistants handled, your new leads and bookings, your Google reviews and your website project.</p>
        </div>
        <p className="relative font-mono text-xs text-zinc-500">Encrypted &amp; backed up daily</p>
      </aside>
      <main className="relative flex flex-col">
        <div className="flex items-center justify-between p-6">
          <Link href="/" className="lg:invisible"><OculonLogo size="sm" /></Link>
          <div className="flex items-center gap-2.5">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center px-6 pb-16">
          <div className="w-full max-w-sm">{children}</div>
        </div>
      </main>
    </div>
  );
}
