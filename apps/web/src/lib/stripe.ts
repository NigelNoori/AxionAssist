import "server-only";
import Stripe from "stripe";

export const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY) : null;

/** Map plan + interval → Stripe price id (set in .env). */
export function priceIdFor(plan: string, interval: "month" | "year") {
  const key = `STRIPE_PRICE_${plan.toUpperCase()}_${interval === "year" ? "YEARLY" : "MONTHLY"}`;
  return process.env[key];
}

export const CREDIT_PACK_PRICES: Record<string, { env: string; credits: number }> = {
  "10k": { env: "STRIPE_PRICE_CREDITS_10K", credits: 10_000 },
  "50k": { env: "STRIPE_PRICE_CREDITS_50K", credits: 50_000 },
  "200k": { env: "STRIPE_PRICE_CREDITS_200K", credits: 200_000 },
};

/** Monthly credits granted on each successful subscription invoice. */
export const PLAN_CREDITS: Record<string, number> = { free: 500, starter: 10_000, pro: 50_000, agency: 200_000 };
