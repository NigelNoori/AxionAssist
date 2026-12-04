import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, Mail, MapPin, Clock, Phone } from "lucide-react";
import { ContactForm } from "@/components/site/ContactForm";
import { PageHero } from "@/components/site/PageParts";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: "Book a free 15-minute call with Oculon Studio in Calgary." };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  return (
    <>
      <PageHero eyebrow="Contact" title="Let’s talk about your business" intro="Send us a message or book a free 15-minute call. We reply within one business day." />
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10 py-16 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7">
          <ContactForm defaultService={service} />
        </div>
        <aside className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] p-6 space-y-4 text-sm">
            <div className="flex items-center gap-3"><Mail className="w-4 h-4 text-[#007A70] dark:text-[#00E5D1]" /><a href={`mailto:${SITE.email}`} className="hover:underline">{SITE.email}</a></div>
            <div className="flex items-center gap-3"><Phone className="w-4 h-4 text-[#007A70] dark:text-[#00E5D1]" />{SITE.phone}</div>
            <div className="flex items-center gap-3"><MapPin className="w-4 h-4 text-[#007A70] dark:text-[#00E5D1]" />{SITE.location}</div>
            <div className="flex items-center gap-3"><Clock className="w-4 h-4 text-[#007A70] dark:text-[#00E5D1]" />Mon–Fri · 9am–6pm MT</div>
          </div>
          <div className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#D5E1E3] dark:border-[#22222C] font-heading font-semibold">Book a free 15-minute call</div>
            <div className="p-6 text-sm text-slate-600 dark:text-zinc-400">
              <p>See which days are open and pick a time that suits you — we confirm by email.</p>
              <Link href="/book" className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00E5D1] text-[#070709] text-sm font-semibold">
                <CalendarDays className="w-4 h-4" /> Open the booking calendar
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
