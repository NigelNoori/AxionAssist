import { ChatWorkspace } from "@/components/dashboard/ChatWorkspace";
import { CONVERSATIONS } from "@/lib/demo-data";

export const metadata = { title: "AI Chat" };

export default function ChatPage() {
  return <ChatWorkspace conversations={CONVERSATIONS} />;
}
