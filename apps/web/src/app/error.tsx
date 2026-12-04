"use client";

import Link from "next/link";
import { useEffect } from "react";
import { OculonMark } from "@/components/brand/OculonLogo";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <main className="min-h-screen flex items-center justify-center px-6 bg-architectural-grid">
      <div className="text-center max-w-md">
        <OculonMark size={56} className="mx-auto" />
        <p className="mt-8 font-mono text-sm text-[#007A70] dark:text-[#00E5D1]">500</p>
        <h1 className="mt-2 font-heading text-4xl font-semibold">Something went wrong.</h1>
        <p className="mt-3 text-slate-600 dark:text-zinc-400">Our team has been notified. Try again, or head back home.</p>
        {error.digest && <p className="mt-2 font-mono text-xs text-slate-500">Ref: {error.digest}</p>}
        <div className="mt-8 flex justify-center gap-3">
          <button onClick={reset} className="px-6 py-3 rounded-full bg-[#00E5D1] text-[#070709] text-sm font-semibold cursor-pointer">Try again</button>
          <Link href="/" className="px-6 py-3 rounded-full border border-[#D5E1E3] dark:border-[#22222C] text-sm font-medium">Home</Link>
        </div>
      </div>
    </main>
  );
}
