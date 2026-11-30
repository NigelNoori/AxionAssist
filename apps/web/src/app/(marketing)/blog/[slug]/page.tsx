import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { POSTS, getPost } from "@/content/blog";
import { CtaBanner } from "@/components/site/PageParts";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.meta.title,
    description: post.meta.description,
    openGraph: { type: "article", title: post.meta.title, description: post.meta.description, publishedTime: post.meta.date },
  };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const { Component, meta } = post;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: meta.title,
    description: meta.description,
    datePublished: meta.date,
    author: { "@type": "Organization", name: meta.author ?? SITE.name },
    publisher: { "@type": "Organization", name: SITE.name },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="px-6 lg:px-10 pt-14 pb-10 max-w-3xl mx-auto">
        <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-zinc-400 hover:text-[#008A7E] dark:hover:text-[#00E5D1]">
          <ArrowLeft className="w-4 h-4" /> All articles
        </Link>
        <div className="mt-8 font-mono text-xs text-[#008A7E] dark:text-[#00E5D1]">
          {meta.category} · {meta.readTime} · {meta.date && new Date(meta.date).toLocaleDateString("en-CA", { dateStyle: "long" })}
        </div>
        <h1 className="mt-3 font-heading text-4xl sm:text-5xl font-semibold leading-[1.08] tracking-[-0.03em]">{meta.title}</h1>
        <div className="mt-10 prose-axion">
          <Component />
        </div>
      </article>
      <CtaBanner />
    </>
  );
}
