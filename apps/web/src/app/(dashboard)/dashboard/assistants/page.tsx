import Link from "next/link";
import { PageHeader, Panel } from "@/components/dashboard/ui";
import { AssistantsView } from "@/components/client/AssistantsView";
import { ASSISTANTS } from "@/lib/demo-data";

export const metadata = { title: "AI assistants" };

export default function AssistantsPage() {
  return (
    <>
      <PageHeader title="Your AI assistants" description="Turn assistants on or off and change what they say first. Our team builds and trains them for you." />
      <AssistantsView assistants={ASSISTANTS} />
      <Panel className="mt-6" title="Want it to say or do something new?">
        <p className="text-sm text-slate-600 dark:text-zinc-400">
          Assistants answer from your <Link href="/dashboard/business-info" className="text-[#007A70] dark:text-[#00E5D1] font-medium">business info</Link>. Update your hours, prices or FAQs there, or{" "}
          <Link href="/dashboard/requests" className="text-[#007A70] dark:text-[#00E5D1] font-medium">send us a request</Link> for bigger changes (new phone number, transfer rules, booking options).
        </p>
      </Panel>
    </>
  );
}
