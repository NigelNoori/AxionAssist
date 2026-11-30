import { ApiKeyManager } from "@/components/dashboard/ApiKeyManager";
import { PageHeader } from "@/components/dashboard/ui";
import { API_KEYS } from "@/lib/demo-data";

export const metadata = { title: "API Keys" };

export default function ApiKeysPage() {
  return (
    <>
      <PageHeader title="API keys" description="Trigger agents and chat from your own apps. Keys are hashed — we only show them once. See /docs/api." />
      <ApiKeyManager keys={API_KEYS} />
    </>
  );
}
