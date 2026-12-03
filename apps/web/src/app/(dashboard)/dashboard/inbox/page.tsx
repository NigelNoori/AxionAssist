import { PageHeader } from "@/components/dashboard/ui";
import { InboxView } from "@/components/client/InboxView";
import { INBOX } from "@/lib/demo-data";

export const metadata = { title: "Inbox" };

export default function InboxPage() {
  return (
    <>
      <PageHeader title="Inbox" description="Every call, text, chat, social message, form and review in one place — with what your AI assistant already handled." />
      <InboxView items={INBOX} />
    </>
  );
}
