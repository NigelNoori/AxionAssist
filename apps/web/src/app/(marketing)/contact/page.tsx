import type { Metadata } from "next";
import { Mail, MapPin, Clock, Phone } from "lucide-react";
import { ContactForm } from "@/components/site/ContactForm";
import { PageHero } from "@/components/site/PageParts";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: "Book a free 20-minute call with Axion Assist in Calgary." };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  const calLink = process.env.NEXT_PUBLIC_CAL_LINK; // e.g. "axionassist/discovery"
  return (
    <>
      <PageHero eyebrow="Contact" title="Let’s talk about your business" intro="Send us a message or book a free 20-minute call. We reply within one business day." />
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10 py-16 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7">
          <ContactForm defaultService={service} />
        </div>
        <aside className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] p-6 space-y-4 text-sm">
            <div className="flex items-center gap-3"><Mail className="w-4 h-4 text-[#008A7E] dark:text-[#00E5D1]" /><a href={`mailto:${SITE.email}`} className="hover:underline">{SITE.email}</a></div>
            <div className="flex items-center gap-3"><Phone className="w-4 h-4 text-[#008A7E] dark:text-[#00E5D1]" />{SITE.phone}</div>
            <div className="flex items-center gap-3"><MapPin className="w-4 h-4 text-[#008A7E] dark:text-[#00E5D1]" />{SITE.location}</div>
            <div className="flex items-center gap-3"><Clock className="w-4 h-4 text-[#008A7E] dark:text-[#00E5D1]" />Mon–Fri · 9am–6pm MT</div>
          </div>
          <div className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#D5E1E3] dark:border-[#22222C] font-heading font-semibold">Book a free 20-minute call</div>
            {calLink ? (
              <iframe title="Book a call" src={`https://cal.com/${calLink}?embed=true&theme=auto`} className="w-full h-[560px] bg-transparent" loading="lazy" />
            ) : (
              <p className="p-6 text-sm text-slate-600 dark:text-zinc-400">
                Set <code className="font-mono">NEXT_PUBLIC_CAL_LINK</code> to embed your Cal.com booking page here. Until then, email us and we’ll send times.
              </p>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}
