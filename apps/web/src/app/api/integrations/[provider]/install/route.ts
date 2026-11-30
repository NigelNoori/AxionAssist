import { redirect } from "next/navigation";
import { getViewer } from "@/lib/auth/session";

/**
 * Starts an integration connection. GitHub uses a GitHub App install;
 * others use OAuth. Callbacks store encrypted credentials in `integrations`.
 */
export async function GET(_req: Request, { params }: { params: Promise<{ provider: string }> }) {
  const { provider } = await params;
  const viewer = await getViewer();
  if (viewer.demo) redirect("/dashboard/integrations?demo=1");

  switch (provider) {
    case "github": {
      const app = process.env.GITHUB_APP_SLUG;
      if (!app) redirect("/dashboard/integrations?error=github_not_configured");
      redirect(`https://github.com/apps/${app}/installations/new?state=${viewer.workspace.id}`);
    }
    default:
      // TODO: add OAuth flows for figma, slack, hubspot, vercel (same pattern: state=workspaceId, encrypt tokens).
      redirect(`/dashboard/integrations?error=${encodeURIComponent(provider)}_coming_soon`);
  }
}
