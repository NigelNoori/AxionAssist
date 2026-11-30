import { MODELS } from "@/lib/ai/models";
import { isProviderConfigured } from "@/lib/ai/provider";

/** Which models the chat picker can offer (no secrets returned). */
export async function GET() {
  return Response.json(
    MODELS.map((m) => ({ id: m.id, label: m.label, provider: m.provider, description: m.description, available: isProviderConfigured(m.provider) })),
  );
}
