export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-3xl mx-auto px-6 lg:px-10 py-16">
      <p className="mb-6 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm text-amber-800 dark:text-amber-200">
        Template — have a lawyer review before you rely on it.
      </p>
      <article className="prose-axion">{children}</article>
    </div>
  );
}
