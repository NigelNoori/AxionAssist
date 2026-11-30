import { z } from "zod";
import { getDb, newsletterSubscribers } from "@axion/db";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const Body = z.object({ email: z.string().trim().email().max(200) });

export async function POST(req: Request) {
  if (!rateLimit(`newsletter:${clientIp(req)}`, 5, 10 * 60_000).ok) {
    return Response.json({ error: "Too many attempts. Try again later." }, { status: 429 });
  }
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Please enter a valid email address." }, { status: 400 });

  const db = getDb();
  if (db) {
    await db
      .insert(newsletterSubscribers)
      .values({ email: parsed.data.email.toLowerCase() })
      .onConflictDoNothing();
  }
  return Response.json({ success: true, message: "You're subscribed — first brief lands Tuesday." });
}
