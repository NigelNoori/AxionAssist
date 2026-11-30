import type { Metadata } from "next";
import { AxionMark } from "@/components/brand/AxionLogo";
import { Card, CtaBanner, PageHero, Section } from "@/components/site/PageParts";
import { ParallaxLayer } from "@/components/motion/ParallaxImage";
import { TEAM, VALUES } from "@/data/marketing";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Axion Assist is a web and AI agent studio based in Edmonton, Canada.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={<>Two arches. <span className="text-axion-gradient">One studio.</span></>}
        intro="Our logo is two arches locked together: craft and intelligence. We started Axion Assist because businesses were forced to choose between beautiful websites and useful automation. We build both, and we make them work together."
      />
      <Section>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-5 text-[17px] leading-relaxed text-slate-600 dark:text-zinc-300">
            <h2 className="font-heading text-3xl font-semibold text-[#0B1215] dark:text-white">Our story</h2>
            <p>
              Axion Assist is based in {SITE.location}. We design and engineer 3D websites, full-stack platforms and AI agents for
              founders, agencies and growing companies across North America and beyond.
            </p>
            <p>
              Along the way we built our own tools — an AI workspace, an agent builder and a website generator — and turned them
              into the Axion platform, so our clients can keep improving after launch.
            </p>
            <p>Your data is hosted in Canada, your code is yours, and every agent we ship comes with guardrails and clear costs.</p>
          </div>
          <ParallaxLayer speed={0.25} className="flex justify-center">
            <div className="relative w-full max-w-md aspect-square rounded-[40px] border border-[#D5E1E3] dark:border-[#22222C] bg-architectural-grid flex items-center justify-center overflow-hidden">
              <div aria-hidden="true" className="absolute inset-0 amber-glow-radial" />
              <AxionMark size={120} className="relative" />
            </div>
          </ParallaxLayer>
        </div>
      </Section>
      <Section eyebrow="Values" title="What we care about">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUES.map((v) => (
            <Card key={v.title} className="p-6">
              <h3 className="font-heading text-lg font-semibold">{v.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">{v.body}</p>
            </Card>
          ))}
        </div>
      </Section>
      <Section eyebrow="Team" title="The people behind it">
        <div className="grid sm:grid-cols-3 gap-6">
          {TEAM.map((m) => (
            <Card key={m.name + m.role} className="p-6">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#00E5D1] to-[#008A7E] flex items-center justify-center font-heading text-lg font-semibold text-[#070709]">
                {m.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <h3 className="mt-4 font-heading text-lg font-semibold">{m.name}</h3>
              <p className="text-sm text-[#008A7E] dark:text-[#00E5D1]">{m.role}</p>
              <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">{m.bio}</p>
            </Card>
          ))}
        </div>
      </Section>
      <CtaBanner />
    </>
  );
}
