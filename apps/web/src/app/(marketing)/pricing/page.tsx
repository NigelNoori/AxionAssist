import type { Metadata } from "next";
import { PRICING_FAQS } from "@/data/marketing";
import { CurrencySwitch } from "@/components/site/Currency";
import { Faq, PageHero, Section } from "@/components/site/PageParts";
import { LaunchOfferBanner, PricingTabs } from "@/components/marketing/PricingSections";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Launch-stage pricing in CAD: custom websites with 3D, motion and parallax from $750, and AI agents (chatbot, phone & SMS receptionist, reviews, social media, follow-up) from $450 setup.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        align="center"
        eyebrow="Pricing · launch-stage rates"
        title={<>Clear starter pricing. <span className="text-axion-gradient">No long contracts.</span></>}
        intro="Two ways we help: custom web engineering with 3D, motion and parallax, and AI agents that automate your customer conversations. All prices in CAD, plus GST."
      />
      <Section>
        <PricingTabs />
      </Section>
      <Section>
        <LaunchOfferBanner />
      </Section>
      <Section eyebrow="FAQ" title="Pricing questions">
        <div className="max-w-3xl"><Faq items={PRICING_FAQS} /></div>
      </Section>
      <Section className="!pt-0">
        <CurrencySwitch />
      </Section>
    </>
  );
}
