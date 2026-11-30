import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { POSTS } from "@/content/blog";
import { InsightVisual } from "@/components/marketing/InsightVisual";
import { CtaBanner, PageHero, Section } from "@/components/site/PageParts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Guides on 3D web, AI agents, performance and growth from the Axion Assist studio.",
};

export default function BlogIndex() {
  const [featured, ...rest] = POSTS;
  return (
    <>
      <PageHero eyebrow="Blog" title="Guides on web, 3D & AI" intro="Practical breakdowns from projects we ship — what worked, what didn’t, and the numbers." />
      <Section>
        <Link href={`/blog/${featured.slug}`} className="group grid lg:grid-cols-2 rounded-3xl overflow-hidden border border-[#D5E1E3] dark:border-[#22222C] bg-white/85 dark:bg-[#111116]/75 hover:border-[#008A7E]/60 dark:hover:border-[#00E5D1]/55 transition-colors">
          <div className="min-h-[240px] [&>*]:h-full">
            <InsightVisual type={featured.meta.visual ?? "spatial"} />
          </div>
          <div className="p-8 sm:p-10 flex flex-col justify-center">
            <div className="font-mono text-xs text-[#008A7E] dark:text-[#00E5D1]">{featured.meta.category} · {featured.meta.readTime}</div>
            <h2 className="mt-3 font-heading text-3xl font-semibold leading-tight group-hover:text-[#008A7E] dark:group-hover:text-[#5CFFF0] transition-colors">{featured.meta.title}</h2>
            <p className="mt-3 text-slate-600 dark:text-zinc-400">{featured.meta.description}</p>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#008A7E] dark:text-[#00E5D1]">Read article <ArrowRight className="w-4 h-4" /></span>
          </div>
        </Link>
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          {rest.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group rounded-2xl overflow-hidden border border-[#D5E1E3] dark:border-[#22222C] bg-white/85 dark:bg-[#111116]/75 hover:border-[#008A7E]/60 dark:hover:border-[#00E5D1]/55 transition-colors">
              <InsightVisual type={p.meta.visual ?? "agents"} />
              <div className="p-6">
                <div className="font-mono text-xs text-[#008A7E] dark:text-[#00E5D1]">{p.meta.category} · {p.meta.readTime}</div>
                <h2 className="mt-2 font-heading text-xl font-semibold leading-snug">{p.meta.title}</h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">{p.meta.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>
      <CtaBanner />
    </>
  );
}
