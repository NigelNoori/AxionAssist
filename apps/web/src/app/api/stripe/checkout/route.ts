import { eq } from "drizzle-orm";
import { z } from "zod";
import { getDb, workspaces } from "@axion/db";
import { getViewer, requireRole } from "@/lib/auth/session";
import { CREDIT_PACK_PRICES, priceIdFor, stripe } from "@/lib/stripe";
import { SITE } from "@/lib/site";

const Body = z.discriminatedUnion("type", [
  z.object({ type: z.literal("plan"), plan: z.enum(["starter", "pro", "agency"]), interval: z.enum(["month", "year"]) }),
  z.object({ type: z.literal("credits"), pack: z.enum(["10k", "50k", "200k"]) }),
]);

/** Creates a Stripe Checkout session for a plan upgrade or a credit pack. */
export async function POST(req: Request) {
  await requireRole("admin");
  const viewer = await getViewer();
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Invalid request." }, { status: 400 });
  if (!stripe || viewer.demo) return Response.json({ error: "Billing isn't configured yet (STRIPE_SECRET_KEY)." }, { status: 503 });

  const db = getDb()!;
  let customerId = (await db.select({ c: workspaces.stripeCustomerId }).from(workspaces).where(eq(workspaces.id, viewer.workspace.id)))[0]?.c;
  if (!customerId) {
    const customer = await stripe.customers.create({ email: viewer.user.email, name: viewer.workspace.name, metadata: { workspaceId: viewer.workspace.id } });
    customerId = customer.id;
    await db.update(workspaces).set({ stripeCustomerId: customerId }).where(eq(workspaces.id, viewer.workspace.id));
  }

  const body = parsed.data;
  const price = body.type === "plan" ? priceIdFor(body.plan, body.interval) : process.env[CREDIT_PACK_PRICES[body.pack].env];
  if (!price) return Response.json({ error: "Price not configured." }, { status: 500 });

  const session = await stripe.checkout.sessions.create({
    mode: body.type === "plan" ? "subscription" : "payment",
    customer: customerId,
    line_items: [{ price, quantity: 1 }],
    automatic_tax: { enabled: true },
    customer_update: { address: "auto" },
    allow_promotion_codes: true,
    success_url: `${SITE.url}/dashboard/billing?success=1`,
    cancel_url: `${SITE.url}/dashboard/billing?canceled=1`,
    metadata: {
      workspaceId: viewer.workspace.id,
      ...(body.type === "plan" ? { plan: body.plan } : { credits: String(CREDIT_PACK_PRICES[body.pack].credits) }),
    },
    ...(body.type === "plan" ? { subscription_data: { metadata: { workspaceId: viewer.workspace.id, plan: body.plan } } } : {}),
  });
  return Response.json({ url: session.url });
}
