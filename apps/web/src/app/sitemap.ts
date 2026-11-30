import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { SERVICES } from "@/data/marketing";
import { SHOWCASE_PROJECTS } from "@/data/siteData";
import { POSTS } from "@/content/blog";
import { DOCS } from "@/content/docs";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPaths = ["", "/services", "/pricing", "/work", "/about", "/blog", "/integrations", "/contact", "/docs", "/changelog", "/careers", "/privacy", "/terms", "/cookies"];
  return [
    ...staticPaths.map((p) => ({ url: `${SITE.url}${p}`, lastModified: now, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 })),
    ...SERVICES.map((s) => ({ url: `${SITE.url}/services/${s.slug}`, lastModified: now, priority: 0.8 })),
    ...SHOWCASE_PROJECTS.map((p) => ({ url: `${SITE.url}/work/${p.id}`, lastModified: now, priority: 0.6 })),
    ...POSTS.map((p) => ({ url: `${SITE.url}/blog/${p.slug}`, lastModified: p.meta.date ? new Date(p.meta.date) : now, priority: 0.6 })),
    ...DOCS.map((d) => ({ url: `${SITE.url}/docs/${d.slug}`, lastModified: now, priority: 0.4 })),
  ];
}
