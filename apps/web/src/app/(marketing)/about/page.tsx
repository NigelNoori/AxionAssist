import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { OculonMark } from "@/components/brand/OculonLogo";
import { Card, CtaBanner, PageHero, Section } from "@/components/site/PageParts";
import { ParallaxLayer } from "@/components/motion/ParallaxImage";
import { WHY_US } from "@/data/marketing";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Oculon Studio is a Calgary-based studio helping small businesses in Calgary, across Canada and beyond with websites and AI agents.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={<>Big-company tools, <span className="text-axion-gradient">small-business prices</span></>}
        intro="Oculon Studio is based in Calgary and helps small businesses here, across Canada and beyond look great online and never miss a customer — with modern websites and friendly AI assistants that answer, book and follow up for you."
      />
      <Section>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-5 text-[17px] leading-relaxed text-slate-600 dark:text-zinc-300">
            <h2 className="font-heading text-3xl font-semibold text-[#0B1215] dark:text-white">Why we started</h2>
            <p>
              Local business owners are busy doing the actual work — fixing furnaces, cutting hair, treating patients. Meanwhile calls go to
              voicemail, website questions go unanswered and happy customers forget to leave reviews.
            </p>
            <p>
              The same AI tools big companies use can fix that, but they’re usually complicated and expensive. We set them up for you,
              connect them to a website that actually brings in customers, and give you one simple dashboard to see it all.
            </p>
            <p className="flex items-center gap-2 text-base"><MapPin className="w-4 h-4 text-[#007A70] dark:text-[#00E5D1]" /> Based in {SITE.location}. Serving {SITE.serviceArea}.</p>
          </div>
          <ParallaxLayer speed={0.2} className="flex justify-center">
            <div className="relative w-full max-w-md aspect-square rounded-[40px] border border-[#D5E1E3] dark:border-[#22222C] bg-architectural-grid flex items-center justify-center overflow-hidden">
              <div aria-hidden="true" className="absolute inset-0 amber-glow-radial" />
              <OculonMark size={110} className="relative" />
            </div>
          </ParallaxLayer>
        </div>
      </Section>
      <Section eyebrow="Our promise" title="What you can expect from us">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_US.map((v) => (
            <Card key={v.title} className="p-6">
              <h3 className="font-heading text-lg font-semibold">{v.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">{v.body}</p>
            </Card>
          ))}
        </div>
      </Section>
      <CtaBanner />
    </>
  );
}
