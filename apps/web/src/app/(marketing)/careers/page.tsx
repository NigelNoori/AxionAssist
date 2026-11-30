import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { JOBS } from "@/data/marketing";
import { PageHero, Section } from "@/components/site/PageParts";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Careers", description: "Join Axion Assist." };

export default function CareersPage() {
  return (
    <>
      <PageHero eyebrow="Careers" title="Build the future of web & AI with us" intro="Small senior team, remote-first, Canadian-based. We care about craft, ownership and shipping." />
      <Section>
        <ul className="divide-y divide-[#D5E1E3] dark:divide-[#22222C] border-y border-[#D5E1E3] dark:border-[#22222C]">
          {JOBS.map((job) => (
            <li key={job.title}>
              <Link href={`mailto:${SITE.email}?subject=${encodeURIComponent("Application: " + job.title)}`} className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-6">
                <div>
                  <h2 className="font-heading text-xl font-semibold group-hover:text-[#008A7E] dark:group-hover:text-[#5CFFF0] transition-colors">{job.title}</h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">{job.summary}</p>
                </div>
                <div className="flex items-center gap-4 font-mono text-xs text-slate-500 dark:text-zinc-400 shrink-0">
                  <span>{job.location}</span>
                  <span>{job.type}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#008A7E] dark:text-[#00E5D1]" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-slate-600 dark:text-zinc-400">Don’t see your role? Email {SITE.email} with your portfolio.</p>
      </Section>
    </>
  );
}
