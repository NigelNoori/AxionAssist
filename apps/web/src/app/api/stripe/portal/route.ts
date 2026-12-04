import { eq } from "drizzle-orm";
import { getDb, workspaces } from "@axion/db";
import { requireRole } from "@/lib/auth/session";
import { stripe } from "@/lib/stripe";
import { SITE } from "@/lib/site";

/** Opens the Stripe Customer Portal (change plan, cards, invoices, cancel). */
export async function POST() {
  const viewer = await requireRole("admin");
  if (!stripe || viewer.demo) return Response.json({ error: "Billing isn't configured yet." }, { status: 503 });
  const [ws] = await getDb()!.select({ c: workspaces.stripeCustomerId }).from(workspaces).where(eq(workspaces.id, viewer.workspace.id));
  if (!ws?.c) return Response.json({ error: "No billing account yet — your Oculon team will set it up." }, { status: 400 });
  const session = await stripe.billingPortal.sessions.create({ customer: ws.c, return_url: `${SITE.url}/dashboard/billing` });
  return Response.json({ url: session.url });
}
