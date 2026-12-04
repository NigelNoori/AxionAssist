export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-3xl mx-auto px-6 lg:px-10 py-16">
      {/* Only shown in French and Farsi (see globals.css .i18n-only). */}
      <p role="note" className="i18n-only mb-8 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-slate-700 dark:text-zinc-300">
        This translation is provided for convenience. If there is any difference between this version and the English version, the English version is the official one and governs.
      </p>
      <article className="prose-axion [&_h1]:font-heading [&_h1]:text-4xl [&_h1]:font-semibold [&_h1]:tracking-tight">{children}</article>
    </div>
  );
}
