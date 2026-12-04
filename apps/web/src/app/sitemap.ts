import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { LISTED_SERVICES as SERVICES } from "@/data/marketing";
import { POSTS } from "@/content/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPaths = ["", "/services", "/pricing", "/about", "/blog", "/contact", "/book", "/privacy", "/terms", "/cookies"];
  return [
    ...staticPaths.map((p) => ({ url: `${SITE.url}${p}`, lastModified: now, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 })),
    ...SERVICES.map((s) => ({ url: `${SITE.url}/services/${s.slug}`, lastModified: now, priority: 0.8 })),
    ...POSTS.map((p) => ({ url: `${SITE.url}/blog/${p.slug}`, lastModified: p.meta.date ? new Date(p.meta.date) : now, priority: 0.6 })),
  ];
}
