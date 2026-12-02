import { PageHeader } from "@/components/dashboard/ui";
import { RequestsView } from "@/components/client/RequestsView";
import { REQUESTS } from "@/lib/demo-data";
import { SITE } from "@/lib/site";

export const metadata = { title: "Requests & help" };

export default function RequestsPage() {
  return (
    <>
      <PageHeader title="Requests & help" description={`Ask for website changes, assistant updates or help. Urgent? Call us at ${SITE.phone}.`} />
      <RequestsView initial={REQUESTS} />
    </>
  );
}
