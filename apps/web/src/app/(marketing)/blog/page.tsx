import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { POSTS } from "@/content/blog";
import { CtaBanner, PageHero, Section } from "@/components/site/PageParts";

export const metadata: Metadata = {
  title: "Tips for small businesses",
  description: "Practical tips on websites, Google reviews, AI phone answering and local marketing for Calgary small businesses.",
};

export default function BlogIndex() {
  return (
    <>
      <PageHero eyebrow="Blog" title="Practical tips for local businesses" intro="Short, no-jargon guides on getting more customers from your website, phone and Google." />
      <Section>
        <div className="grid md:grid-cols-3 gap-6">
          {POSTS.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group flex flex-col rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white/85 dark:bg-[#111116]/75 p-7 hover:border-[#008A7E]/60 dark:hover:border-[#00E5D1]/55 transition-colors">
              <div className="font-mono text-xs text-[#008A7E] dark:text-[#00E5D1]">{p.meta.category} · {p.meta.readTime}</div>
              <h2 className="mt-3 font-heading text-xl font-semibold leading-snug flex-1">{p.meta.title}</h2>
              <p className="mt-3 text-sm text-slate-600 dark:text-zinc-400">{p.meta.description}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#008A7E] dark:text-[#00E5D1]">Read <ArrowRight className="w-4 h-4" /></span>
            </Link>
          ))}
        </div>
      </Section>
      <CtaBanner />
    </>
  );
}
