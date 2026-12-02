import { PageHeader } from "@/components/dashboard/ui";
import { BuildsBoard } from "@/components/admin/BuildsBoard";
import { requireAdmin } from "@/lib/admin/session";
import { BUILDS } from "@/lib/demo-data";

export const metadata = { title: "Builds & progress" };

export default async function BuildsPage() {
  await requireAdmin({ path: "/admin/builds" });
  return (
    <>
      <PageHeader title="Builds & progress" description="Every website and assistant we're building. Moving a card updates the progress the client sees in their dashboard." />
      <BuildsBoard initial={BUILDS} />
    </>
  );
}
