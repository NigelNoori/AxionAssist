import "server-only";
import { and, asc, gte, inArray, lte } from "drizzle-orm";
import { bookingBlocks, bookings, getDb } from "@axion/db";
import { ACTIVE_STATUSES, BOOKING_WINDOW_DAYS, SLOTS, addDays, isWeekend, todayInCalgary, type Availability, type Booking } from "./config";

/** Sample bookings for demo mode, placed on the next business days so the calendar always looks alive. */
function demoData(today: string): { bookings: Booking[]; blocked: string[] } {
  const biz: string[] = [];
  for (let d = addDays(today, -10); biz.length < 30; d = addDays(d, 1)) if (!isWeekend(d)) biz.push(d);
  const future = biz.filter((d) => d > today);
  const past = biz.filter((d) => d < today);
  const b = (day: string, slot: string, name: string, business: string, status: Booking["status"], title = "Discovery call", topic = "", meetingType = "video"): Booking => ({
    id: `demo-${day}-${slot}`, day, slot, durationMin: 20, title, name, email: `${name.split(" ")[0].toLowerCase()}@example.com`, phone: "(403) 555-01" + slot.slice(0, 2), business, topic, notes: null, meetingType, status, source: title === "Discovery call" ? "website" : "admin",
  });
  const list: Booking[] = [
    b(past[past.length - 2], "10:00", "Omar Haddad", "Peak Smile Dental", "accepted", "Monthly check-in", "", "phone"),
    b(past[past.length - 1], "14:00", "Sarah Chen", "Bow River Plumbing & Heating", "accepted", "Website review"),
    b(future[0], "10:00", "Ben Tran", "Crowfoot Physio", "accepted", "Discovery call", "AI phone receptionist"),
    b(future[0], "14:00", "Nadia Qureshi", "Nadia's Nail Studio", "pending", "Discovery call", "Website + AI assistant"),
    // a full day
    ...SLOTS.map((s, i) => b(future[1], s, ["Ava Morin", "Luca Romano", "Jake Miller", "Maya Ito", "Priya Shah", "Tom Becker", "Lena Ortiz"][i], ["Inglewood Pet Grooming", "Marda Loop Bistro", "Foothills Auto Care", "Kensington Cuts", "Bridgeland Yoga", "Evanston Renovations", "Signal Hill Florist"][i], i % 3 === 0 ? "pending" : "accepted", i === 3 ? "Assistant training session" : "Discovery call", "", i === 3 ? "in_person" : "video")),
    b(future[3], "11:00", "Chris Walker", "Airdrie Lawn Care", "tentative", "Discovery call", "Google reviews"),
    b(future[5], "09:00", "Dana Brooks", "Beltline Barbers", "pending", "Discovery call", "Booking chat"),
    b(future[5], "13:00", "Raj Patel", "Mahogany Dental", "accepted", "Proposal walkthrough"),
    b(future[5], "15:00", "Sam Lee", "Chinook Movers", "declined", "Discovery call", "Website"),
    b(future[9], "10:00", "Grace Kim", "Tuscany Tutoring", "pending", "Discovery call", "Website"),
  ];
  return { bookings: list, blocked: [future[7]] };
}

/** All bookings (any status) between two days, for the admin calendar. */
export async function listBookings(from: string, to: string): Promise<{ bookings: Booking[]; blocked: string[] }> {
  const db = getDb();
  if (!db) {
    const d = demoData(todayInCalgary());
    return { bookings: d.bookings.filter((x) => x.day >= from && x.day <= to), blocked: d.blocked };
  }
  const rows = await db.select().from(bookings).where(and(gte(bookings.day, from), lte(bookings.day, to))).orderBy(asc(bookings.day), asc(bookings.slot));
  const blocks = await db.select({ day: bookingBlocks.day }).from(bookingBlocks).where(and(gte(bookingBlocks.day, from), lte(bookingBlocks.day, to)));
  return { bookings: rows as Booking[], blocked: blocks.map((b) => b.day) };
}

/** Public availability for the booking page (no names or contact details). */
export async function getAvailability(): Promise<Availability> {
  const today = todayInCalgary();
  const lastDay = addDays(today, BOOKING_WINDOW_DAYS);
  const db = getDb();
  let active: { day: string; slot: string }[];
  let blocked: string[];
  if (!db) {
    const d = demoData(today);
    active = d.bookings.filter((b) => ACTIVE_STATUSES.includes(b.status));
    blocked = d.blocked;
  } else {
    active = await db
      .select({ day: bookings.day, slot: bookings.slot })
      .from(bookings)
      .where(and(gte(bookings.day, today), lte(bookings.day, lastDay), inArray(bookings.status, ACTIVE_STATUSES)));
    blocked = (await db.select({ day: bookingBlocks.day }).from(bookingBlocks).where(gte(bookingBlocks.day, today))).map((b) => b.day);
  }
  const taken: Record<string, string[]> = {};
  for (const b of active) (taken[b.day] ??= []).push(b.slot);
  return { today, lastDay, taken, blocked };
}
