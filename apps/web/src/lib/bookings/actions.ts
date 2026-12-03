"use server";

import { and, eq, inArray } from "drizzle-orm";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { bookingBlocks, bookings, getDb } from "@axion/db";
import { getAdmin } from "@/lib/admin/session";
import { rateLimit } from "@/lib/rate-limit";
import { escapeHtml, sendEmail } from "@/lib/email/send";
import { SITE } from "@/lib/site";
import { ACTIVE_STATUSES, BOOKING_WINDOW_DAYS, SLOTS, addDays, isWeekend, prettyDay, prettySlot, todayInCalgary, type BookingStatus } from "./config";

const mail = (to: string, subject: string, text: string) =>
  sendEmail({ to, subject, html: `<p>${escapeHtml(text).replace(/\n/g, "<br/>")}</p>` }).catch(() => {});

type Result = { ok: true; id?: string; demo?: boolean } | { ok: false; error: string };

const requestSchema = z.object({
  day: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  slot: z.enum(SLOTS),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  business: z.string().trim().max(160).optional().or(z.literal("")),
  topic: z.string().trim().max(160).optional().or(z.literal("")),
  notes: z.string().trim().max(2000).optional().or(z.literal("")),
  website: z.string().max(0).optional(), // honeypot
  smsConsent: z.boolean().optional().default(false),
});

/** Public: request a free call. Holds the slot as "pending" until an admin RSVPs. */
export async function requestBooking(input: z.input<typeof requestSchema>): Promise<Result> {
  const p = requestSchema.safeParse(input);
  if (!p.success) return { ok: false, error: "Please check the form and try again." };
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (!rateLimit(`booking:${ip}`, 5, 60 * 60_000).ok) return { ok: false, error: "Too many requests. Please call or email us." };

  const { day, slot } = p.data;
  const today = todayInCalgary();
  if (day <= today || day > addDays(today, BOOKING_WINDOW_DAYS) || isWeekend(day)) return { ok: false, error: "That day isn't available." };

  const db = getDb();
  if (!db) return { ok: true, demo: true };

  const [blocked] = await db.select().from(bookingBlocks).where(eq(bookingBlocks.day, day)).limit(1);
  if (blocked) return { ok: false, error: "That day isn't available." };
  try {
    const [row] = await db
      .insert(bookings)
      .values({ day, slot, smsConsentAt: p.data.smsConsent && p.data.phone ? new Date() : null, name: p.data.name, email: p.data.email.toLowerCase(), phone: p.data.phone || null, business: p.data.business || null, topic: p.data.topic || null, notes: p.data.notes || null })
      .returning({ id: bookings.id });
    await mail(
      SITE.email,
      `New call request: ${p.data.business || p.data.name} — ${prettyDay(day)} ${prettySlot(slot)}`,
      `${p.data.name} (${p.data.email}${p.data.phone ? ", " + p.data.phone : ""}) requested a call.\nBusiness: ${p.data.business || "-"}\nInterested in: ${p.data.topic || "-"}\n\n${p.data.notes || ""}\n\nRSVP in the admin panel: /admin/meetings`,
    );
    return { ok: true, id: row.id };
  } catch {
    return { ok: false, error: "Sorry, that time was just taken. Please pick another." };
  }
}

async function requireAdminAction() {
  const admin = await getAdmin();
  if (!admin) throw new Error("Unauthorized");
  return admin;
}

/** Admin: RSVP one booking (accept / maybe / decline). */
export async function rsvpBooking(id: string, status: Extract<BookingStatus, "accepted" | "tentative" | "declined">): Promise<Result> {
  await requireAdminAction();
  if (!["accepted", "tentative", "declined"].includes(status)) return { ok: false, error: "Invalid status" };
  const db = getDb();
  if (!db) return { ok: true, demo: true };
  const [b] = await db.update(bookings).set({ status, updatedAt: new Date() }).where(eq(bookings.id, id)).returning();
  if (b && status !== "tentative") {
    await mail(
      b.email,
      status === "accepted" ? `Confirmed: your call with ${SITE.name} on ${prettyDay(b.day)}` : `About your call request with ${SITE.name}`,
      status === "accepted"
          ? `Hi ${b.name},\n\nYou're booked for ${prettyDay(b.day)} at ${prettySlot(b.slot)} (Calgary time). We'll send the meeting link before the call.\n\n— ${SITE.name}`
          : `Hi ${b.name},\n\nSorry, we can't make ${prettyDay(b.day)} at ${prettySlot(b.slot)}. Please pick another time on our website or reply to this email.\n\n— ${SITE.name}`,
    );
  }
  revalidatePath("/admin/meetings");
  return { ok: true };
}

/** Admin: RSVP every pending booking on a day at once. */
export async function rsvpDay(day: string, status: "accepted" | "declined"): Promise<Result> {
  await requireAdminAction();
  const db = getDb();
  if (!db) return { ok: true, demo: true };
  const pending = await db.select({ id: bookings.id }).from(bookings).where(and(eq(bookings.day, day), eq(bookings.status, "pending")));
  for (const p of pending) await rsvpBooking(p.id, status);
  return { ok: true };
}

/** Admin: close or reopen a day for public bookings. */
export async function setDayBlocked(day: string, blocked: boolean, reason?: string): Promise<Result> {
  await requireAdminAction();
  const db = getDb();
  if (!db) return { ok: true, demo: true };
  if (blocked) await db.insert(bookingBlocks).values({ day, reason: reason ?? null }).onConflictDoNothing();
  else await db.delete(bookingBlocks).where(eq(bookingBlocks.day, day));
  revalidatePath("/admin/meetings");
  revalidatePath("/book");
  return { ok: true };
}

const adminSchema = requestSchema.extend({ title: z.string().trim().min(2).max(120), meetingType: z.enum(["video", "phone", "in_person"]) });

/** Admin: add a meeting directly (already accepted). */
export async function createMeeting(input: z.input<typeof adminSchema>): Promise<Result> {
  await requireAdminAction();
  const p = adminSchema.safeParse(input);
  if (!p.success) return { ok: false, error: "Please fill in the name, email, day and time." };
  const db = getDb();
  if (!db) return { ok: true, demo: true, id: `local-${Date.now()}` };
  const clash = await db.select({ id: bookings.id }).from(bookings).where(and(eq(bookings.day, p.data.day), eq(bookings.slot, p.data.slot), inArray(bookings.status, ACTIVE_STATUSES))).limit(1);
  if (clash.length) return { ok: false, error: "That time is already booked." };
  const [row] = await db
    .insert(bookings)
    .values({ day: p.data.day, slot: p.data.slot, title: p.data.title, meetingType: p.data.meetingType, name: p.data.name, email: p.data.email.toLowerCase(), phone: p.data.phone || null, business: p.data.business || null, notes: p.data.notes || null, status: "accepted", source: "admin" })
    .returning({ id: bookings.id });
  revalidatePath("/admin/meetings");
  return { ok: true, id: row.id };
}
