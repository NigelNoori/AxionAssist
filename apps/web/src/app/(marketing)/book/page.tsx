import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageParts";
import { BookingWidget } from "@/components/booking/BookingWidget";
import { getAvailability } from "@/lib/bookings/data";
import { LISTED_SERVICES } from "@/data/marketing";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a free call",
  description: "Pick a day and time for a free 15-minute call with Oculon Studio in Calgary.",
};
export const dynamic = "force-dynamic";

export default async function BookPage() {
  const availability = await getAvailability();
  return (
    <>
      <PageHero eyebrow="Book a free call" title="Pick a time that works for you" intro={`A free 15-minute call about your website, calls and reviews. Prefer to talk now? Call ${SITE.phone}.`} />
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10 py-14">
        <BookingWidget availability={availability} topics={LISTED_SERVICES.map((s) => s.name)} />
      </div>
    </>
  );
}
