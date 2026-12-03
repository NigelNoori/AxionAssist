import { PageHeader } from "@/components/dashboard/ui";
import { RequestsInbox } from "@/components/admin/RequestsInbox";
import { requireAdmin } from "@/lib/admin/session";
import { adminLabel } from "@/lib/admin/roles";
import { ALL_REQUESTS } from "@/lib/demo-data";

export const metadata = { title: "Client requests" };

export default async function AdminRequestsPage() {
  const admin = await requireAdmin({ path: "/admin/requests" });
  return (
    <>
      <PageHeader title="Client requests" description="Website changes, assistant updates and questions from clients. Assign, answer and close them here." />
      <RequestsInbox initial={ALL_REQUESTS} me={adminLabel(admin.name)} />
    </>
  );
}
