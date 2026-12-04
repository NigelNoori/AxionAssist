import { AxionHero } from "@/components/hero/AxionHero";
import { HomeSections } from "@/components/marketing/HomeSections";
import { demoMode } from "@/lib/auth/config";
import { SITE } from "@/lib/site";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE.name,
  url: SITE.url,
  description: SITE.description,
  email: SITE.email,
  areaServed: ["Calgary", "Airdrie", "Cochrane", "Okotoks", "Chestermere", "Canada", "United States"],
  address: { "@type": "PostalAddress", addressLocality: "Calgary", addressRegion: "AB", addressCountry: "CA" },
  sameAs: Object.values(SITE.social),
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      <AxionHero />
      <HomeSections showDemo={demoMode} />
    </>
  );
}
