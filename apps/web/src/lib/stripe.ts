import "server-only";
import Stripe from "stripe";

export const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY) : null;

/**
 * Clients are billed by Axion Assist through Stripe subscriptions/invoices that the
 * master admin creates. Clients use the Stripe customer portal (/api/stripe/portal)
 * to update their card and download invoices.
 */
