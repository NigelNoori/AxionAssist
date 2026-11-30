import { eq, sql } from "drizzle-orm";
import type Stripe from "stripe";
import { creditLedger, getDb, invoices, subscriptions, webhookEvents, workspaces } from "@axion/db";
import { PLAN_CREDITS, stripe } from "@/lib/stripe";

type Plan = "free" | "starter" | "pro" | "agency" | "enterprise";

/**
 * Stripe webhook — verified signature, idempotent (webhook_events table).
 * Events: checkout.session.completed, customer.subscription.*, invoice.paid
 */
export async function POST(req: Request) {
  if (!stripe || !process.env.STRIPE_WEBHOOK_SECRET) return new Response("Not configured", { status: 503 });
  const db = getDb();
  if (!db) return new Response("No database", { status: 503 });

  const signature = req.headers.get("stripe-signature") ?? "";
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(await req.text(), signature, process.env.STRIPE_WEBHOOK_SECRET);
  } catch {
    return new Response("Invalid signature", { status: 400 });
  }

  // Idempotency: ignore events we've already processed.
  const inserted = await db.insert(webhookEvents).values({ id: event.id, provider: "stripe", type: event.type }).onConflictDoNothing().returning();
  if (inserted.length === 0) return Response.json({ received: true, duplicate: true });

  const grant = async (workspaceId: string, credits: number, reason: string, ref: string) => {
    const rows = await db.insert(creditLedger).values({ workspaceId, delta: credits, reason, referenceId: ref }).onConflictDoNothing().returning();
    if (rows.length) await db.update(workspaces).set({ creditBalance: sql`${workspaces.creditBalance} + ${credits}` }).where(eq(workspaces.id, workspaceId));
  };

  switch (event.type) {
    case "checkout.session.completed": {
      const s = event.data.object;
      const ws = s.metadata?.workspaceId;
      if (ws && s.mode === "payment" && s.metadata?.credits) await grant(ws, Number(s.metadata.credits), "purchase", s.id);
      break;
    }
    case "customer.subscription.created":
    case "customer.subscription.updated":
    case "customer.subscription.deleted": {
      const sub = event.data.object;
      const ws = sub.metadata?.workspaceId;
      const plan = (sub.metadata?.plan ?? "free") as Plan;
      if (!ws) break;
      const status = sub.status as "active" | "trialing" | "past_due" | "canceled" | "incomplete" | "unpaid";
      const periodEnd = (sub as unknown as { current_period_end?: number }).current_period_end ?? sub.items.data[0]?.current_period_end;
      await db
        .insert(subscriptions)
        .values({
          workspaceId: ws,
          stripeSubscriptionId: sub.id,
          stripePriceId: sub.items.data[0]?.price.id ?? "",
          plan,
          status,
          currentPeriodEnd: periodEnd ? new Date(periodEnd * 1000) : null,
          cancelAtPeriodEnd: sub.cancel_at_period_end,
        })
        .onConflictDoUpdate({
          target: subscriptions.stripeSubscriptionId,
          set: { status, plan, cancelAtPeriodEnd: sub.cancel_at_period_end, currentPeriodEnd: periodEnd ? new Date(periodEnd * 1000) : null },
        });
      const active = event.type !== "customer.subscription.deleted" && (status === "active" || status === "trialing");
      await db.update(workspaces).set({ plan: active ? plan : "free" }).where(eq(workspaces.id, ws));
      break;
    }
    case "invoice.paid": {
      const inv = event.data.object;
      const customer = typeof inv.customer === "string" ? inv.customer : inv.customer?.id;
      if (!customer) break;
      const [ws] = await db.select({ id: workspaces.id, plan: workspaces.plan }).from(workspaces).where(eq(workspaces.stripeCustomerId, customer));
      if (!ws) break;
      await db
        .insert(invoices)
        .values({ workspaceId: ws.id, stripeInvoiceId: inv.id ?? event.id, amountCents: inv.amount_paid, currency: inv.currency, status: "paid", hostedUrl: inv.hosted_invoice_url, pdfUrl: inv.invoice_pdf })
        .onConflictDoNothing();
      if (inv.billing_reason === "subscription_cycle" || inv.billing_reason === "subscription_create") {
        await grant(ws.id, PLAN_CREDITS[ws.plan] ?? 0, "plan_grant", inv.id ?? event.id);
      }
      break;
    }
  }
  return Response.json({ received: true });
}
