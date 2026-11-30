import type { ComponentType } from "react";
import GettingStarted, { metadata as m1 } from "./getting-started.mdx";
import Credits, { metadata as m2 } from "./credits.mdx";
import Integrations, { metadata as m3 } from "./integrations.mdx";
import Api, { metadata as m4 } from "./api.mdx";

export const DOCS: { slug: string; Component: ComponentType; meta: typeof m1 }[] = [
  { slug: "getting-started", Component: GettingStarted, meta: m1 },
  { slug: "credits", Component: Credits, meta: m2 },
  { slug: "integrations", Component: Integrations, meta: m3 },
  { slug: "api", Component: Api, meta: m4 },
].sort((a, b) => (a.meta.order ?? 0) - (b.meta.order ?? 0));

export const getDoc = (slug: string) => DOCS.find((d) => d.slug === slug);
