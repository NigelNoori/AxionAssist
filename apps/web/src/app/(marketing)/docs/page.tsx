import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DOCS } from "@/content/docs";

export const metadata: Metadata = { title: "Docs", description: "Guides for the Axion Assist platform." };

export default function DocsHome() {
  return (
    <div>
      <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#008A7E] dark:text-[#00E5D1]">Help center</p>
      <h1 className="mt-3 font-heading text-4xl font-semibold">Axion Assist documentation</h1>
      <p className="mt-3 text-slate-600 dark:text-zinc-400 max-w-2xl">Everything you need to chat with AI, build agents, ship websites and manage billing.</p>
      <div className="mt-10 grid sm:grid-cols-2 gap-5">
        {DOCS.map((d) => (
          <Link key={d.slug} href={`/docs/${d.slug}`} className="group rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] p-6 hover:border-[#008A7E]/60 dark:hover:border-[#00E5D1]/55 transition-colors">
            <div className="font-mono text-[11px] uppercase text-slate-500 dark:text-zinc-500">{d.meta.section}</div>
            <h2 className="mt-2 font-heading text-xl font-semibold">{d.meta.title}</h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-zinc-400">{d.meta.description}</p>
            <ArrowRight className="mt-4 w-4 h-4 text-[#008A7E] dark:text-[#00E5D1] transition-transform group-hover:translate-x-1" />
          </Link>
        ))}
      </div>
    </div>
  );
}
