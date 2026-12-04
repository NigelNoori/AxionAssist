import { z } from "zod";
import { getDb, leads } from "@axion/db";
import { escapeHtml, sendEmail } from "@/lib/email/send";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const Body = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid work email address.").max(200),
  company: z.string().trim().max(160).optional().default(""),
  phone: z.string().trim().max(40).optional().default(""),
  smsConsent: z.boolean().optional().default(false),
  service: z.string().trim().max(120).optional().default("Not sure yet"),
  budget: z.string().trim().max(60).optional().default(""),
  details: z.string().trim().max(3000).optional().default(""),
  source: z.enum(["contact_form", "ai_chat", "quote_modal"]).optional().default("quote_modal"),
});

/** Project inquiry / contact form → saved as a Lead + email notification. */
export async function POST(req: Request) {
  if (!rateLimit(`inquiry:${clientIp(req)}`, 5, 10 * 60_000).ok) {
    return Response.json({ error: "Too many submissions. Please try again later." }, { status: 429 });
  }
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0]?.message ?? "Invalid form." }, { status: 400 });
  }
  const data = parsed.data;
  const referenceId = `AX-${Math.floor(100000 + Math.random() * 900000)}`;

  const db = getDb();
  if (db) {
    await db.insert(leads).values({
      referenceId,
      name: data.name,
      email: data.email.toLowerCase(),
      company: data.company || null,
      phone: data.phone || null,
      // Proof of SMS opt-in (CASL / carrier rules): only when a phone was given and the box was checked.
      smsConsentAt: data.smsConsent && data.phone ? new Date() : null,
      service: data.service,
      budget: data.budget || null,
      details: data.details || null,
      source: data.source === "ai_chat" ? "ai_chat" : "contact_form",
    });
  }

  const notifyTo = process.env.LEADS_NOTIFY_EMAIL;
  await Promise.all([
    notifyTo
      ? sendEmail({
          to: notifyTo,
          replyTo: data.email,
          subject: `New lead ${referenceId}: ${data.name} — ${data.service}`,
          html: `<p><b>${escapeHtml(data.name)}</b> (${escapeHtml(data.email)})${data.company ? ` · ${escapeHtml(data.company)}` : ""}${data.phone ? ` · ${escapeHtml(data.phone)}${data.smsConsent ? " (SMS opt-in ✓)" : " (no SMS consent)"}` : ""}</p>
<p>Service: ${escapeHtml(data.service)}<br/>Budget: ${escapeHtml(data.budget)}</p><p>${escapeHtml(data.details).replace(/\n/g, "<br/>")}</p>`,
        })
      : null,
    sendEmail({
      to: data.email,
      subject: `We received your message (${referenceId})`,
      html: `<p>Hi ${escapeHtml(data.name.split(" ")[0])},</p><p>Thanks for reaching out to Oculon Studio. We’ll reply within one business day.</p><p>Your reference: <b>${referenceId}</b></p><p>— Oculon Studio</p>`,
    }),
  ]);

  return Response.json({ success: true, referenceId, receivedAt: new Date().toISOString() });
}
