import Link from "next/link";
import { AxionLogo, AxionMark } from "@/components/brand/AxionLogo";
import { ThemeToggle } from "@/components/site/ThemeToggle";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <aside className="relative hidden lg:flex flex-col justify-between p-12 overflow-hidden bg-[#070709] text-white">
        <div aria-hidden="true" className="absolute inset-0 bg-architectural-grid opacity-60 [--grid-line:rgba(255,255,255,0.04)]" />
        <div aria-hidden="true" className="absolute -bottom-40 -left-20 w-[700px] h-[700px] amber-glow-radial [--radial-glow-1:rgba(0,229,209,0.22)]" />
        <Link href="/" className="relative dark"><AxionLogo /></Link>
        <div className="relative">
          <div className="dark animate-[pulse_6s_ease-in-out_infinite]"><AxionMark size={90} /></div>
          <h2 className="mt-10 font-heading text-4xl font-semibold leading-tight max-w-md">
            Build websites that move and agents that work.
          </h2>
          <p className="mt-4 text-zinc-400 max-w-md">Chat with Claude, Gemini and GPT, design agents visually, ship sites to GitHub — all in one workspace.</p>
        </div>
        <p className="relative font-mono text-xs text-zinc-500">Data hosted in Canada · SOC-2-ready practices</p>
      </aside>
      <main className="relative flex flex-col">
        <div className="flex items-center justify-between p-6">
          <Link href="/" className="lg:invisible"><AxionLogo size="sm" /></Link>
          <ThemeToggle />
        </div>
        <div className="flex-1 flex items-center justify-center px-6 pb-16">
          <div className="w-full max-w-sm">{children}</div>
        </div>
      </main>
    </div>
  );
}
