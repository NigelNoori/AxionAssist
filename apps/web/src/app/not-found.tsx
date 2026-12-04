import Link from "next/link";
import { OculonMark } from "@/components/brand/OculonLogo";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 bg-architectural-grid">
      <div className="text-center">
        <OculonMark size={56} className="mx-auto" />
        <p className="mt-8 font-mono text-sm text-[#007A70] dark:text-[#00E5D1]">404</p>
        <h1 className="mt-2 font-heading text-4xl sm:text-5xl font-semibold">This page drifted off the grid.</h1>
        <p className="mt-3 text-slate-600 dark:text-zinc-400">The link may be broken or the page may have moved.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/" className="px-6 py-3 rounded-full bg-[#00E5D1] text-[#070709] text-sm font-semibold">Back home</Link>
          <Link href="/contact" className="px-6 py-3 rounded-full border border-[#D5E1E3] dark:border-[#22222C] text-sm font-medium">Contact us</Link>
        </div>
      </div>
    </main>
  );
}
