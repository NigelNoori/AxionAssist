"use client";

const STACK = [
  "Next.js",
  "React",
  "Three.js",
  "TypeScript",
  "Claude",
  "Gemini",
  "OpenAI",
  "GitHub",
  "PostgreSQL",
  "pgvector",
  "Stripe",
  "Figma",
  "Vercel",
  "Tailwind CSS",
  "LangGraph",
  "MCP",
];

/** Infinite "built with" strip between the hero and the services. */
export function LogoMarquee() {
  const row = [...STACK, ...STACK];
  return (
    <section aria-label="Technologies we build with" className="relative py-8 border-b border-[#D5E1E3] dark:border-[#22222C]/70 overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-[#F5F8F8] dark:from-[#070709] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-[#F5F8F8] dark:from-[#070709] to-transparent" />
      <div className="flex w-max animate-marquee motion-reduce:animate-none gap-12 pr-12">
        {row.map((name, i) => (
          <span
            key={`${name}-${i}`}
            className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-slate-400 dark:text-zinc-600 whitespace-nowrap"
          >
            {name}
            <span aria-hidden="true" className="ml-12 text-[#00E5D1]/60">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}
