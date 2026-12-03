import { Button, PageHeader } from "@/components/dashboard/ui";
import { MeetingsCalendar } from "@/components/admin/MeetingsCalendar";
import { requireAdmin } from "@/lib/admin/session";
import { addDays, todayInCalgary } from "@/lib/bookings/config";
import { listBookings } from "@/lib/bookings/data";

export const metadata = { title: "Meetings & bookings" };

export default async function MeetingsPage() {
  await requireAdmin({ path: "/admin/meetings" });
  const today = todayInCalgary();
  const { bookings, blocked } = await listBookings(addDays(today, -62), addDays(today, 180));
  return (
    <>
      <PageHeader
        title="Meetings & bookings"
        description="Every booked call and meeting. RSVP to requests from the website, add meetings, and block days you're not available."
        actions={<Button href="/book">Open public booking page</Button>}
      />
      <MeetingsCalendar initial={bookings} blocked={blocked} today={today} />
    </>
  );
}
