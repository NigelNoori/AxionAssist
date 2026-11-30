import type { ComponentType } from "react";
import Post1, { metadata as m1 } from "./3d-parallax-dwell-time.mdx";
import Post2, { metadata as m2 } from "./custom-ai-agents-24-7.mdx";
import Post3, { metadata as m3 } from "./modern-web-stack-2026.mdx";

/** Add a new post: create `slug.mdx` with `export const metadata = {...}` and register it here. */
export const POSTS: { slug: string; Component: ComponentType; meta: typeof m1 }[] = [
  { slug: "3d-parallax-dwell-time", Component: Post1, meta: m1 },
  { slug: "custom-ai-agents-24-7", Component: Post2, meta: m2 },
  { slug: "modern-web-stack-2026", Component: Post3, meta: m3 },
].sort((a, b) => (b.meta.date ?? "").localeCompare(a.meta.date ?? ""));

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
