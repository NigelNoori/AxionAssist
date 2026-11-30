import type { Metadata } from "next";
import Changelog from "@/content/changelog.mdx";
import { PageHero } from "@/components/site/PageParts";

export const metadata: Metadata = { title: "Changelog", description: "What's new in Axion Assist." };

export default function ChangelogPage() {
  return (
    <>
      <PageHero eyebrow="Changelog" title="What’s new" intro="Product updates, new integrations and improvements." />
      <div className="max-w-3xl mx-auto px-6 lg:px-10 py-16 prose-axion">
        <Changelog />
      </div>
    </>
  );
}
