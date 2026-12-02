import { PageHeader } from "@/components/dashboard/ui";
import { MeetingsView } from "@/components/admin/MeetingsView";
import { requireAdmin } from "@/lib/admin/session";
import { MEETINGS } from "@/lib/demo-data";

export const metadata = { title: "Meetings" };

export default async function MeetingsPage() {
  const admin = await requireAdmin({ path: "/admin/meetings" });
  return (
    <>
      <PageHeader title="Meetings" description="Discovery calls with leads, reviews and training sessions with clients." />
      <MeetingsView initial={MEETINGS} me={admin.name} />
    </>
  );
}
