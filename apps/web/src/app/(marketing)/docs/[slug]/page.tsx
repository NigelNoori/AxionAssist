import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DOCS, getDoc } from "@/content/docs";

export function generateStaticParams() {
  return DOCS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const doc = getDoc((await params).slug);
  return doc ? { title: `${doc.meta.title} · Docs`, description: doc.meta.description } : {};
}

export default async function DocPage({ params }: { params: Promise<{ slug: string }> }) {
  const doc = getDoc((await params).slug);
  if (!doc) notFound();
  const { Component, meta } = doc;
  return (
    <article className="max-w-3xl">
      <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#008A7E] dark:text-[#00E5D1]">{meta.section}</p>
      <h1 className="mt-3 font-heading text-4xl font-semibold">{meta.title}</h1>
      <p className="mt-2 text-slate-600 dark:text-zinc-400">{meta.description}</p>
      <div className="mt-8 prose-axion">
        <Component />
      </div>
    </article>
  );
}
