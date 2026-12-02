import type { ComponentType } from "react";
import Post1, { metadata as m1 } from "./missed-calls-cost.mdx";
import Post2, { metadata as m2 } from "./more-google-reviews.mdx";
import Post3, { metadata as m3 } from "./small-business-website-checklist.mdx";

/** Add a new post: create `slug.mdx` with `export const metadata = {...}` and register it here. */
export const POSTS: { slug: string; Component: ComponentType; meta: typeof m1 }[] = [
  { slug: "missed-calls-cost", Component: Post1, meta: m1 },
  { slug: "more-google-reviews", Component: Post2, meta: m2 },
  { slug: "small-business-website-checklist", Component: Post3, meta: m3 },
].sort((a, b) => (b.meta.date ?? "").localeCompare(a.meta.date ?? ""));

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
