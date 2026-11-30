import Link from "next/link";
import { DOCS } from "@/content/docs";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const sections = Array.from(new Set(DOCS.map((d) => d.meta.section ?? "Docs")));
  return (
    <div className="max-w-[1320px] mx-auto px-6 lg:px-10 py-12 grid lg:grid-cols-[240px_1fr] gap-10">
      <aside className="lg:sticky lg:top-24 self-start">
        <Link href="/docs" className="font-heading text-lg font-semibold">Docs</Link>
        <nav aria-label="Documentation" className="mt-5 space-y-6 text-sm">
          {sections.map((section) => (
            <div key={section}>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500 dark:text-zinc-500">{section}</div>
              <ul className="mt-2 space-y-1.5">
                {DOCS.filter((d) => (d.meta.section ?? "Docs") === section).map((d) => (
                  <li key={d.slug}>
                    <Link href={`/docs/${d.slug}`} className="text-slate-700 dark:text-zinc-300 hover:text-[#008A7E] dark:hover:text-[#00E5D1]">
                      {d.meta.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
