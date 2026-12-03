/**
 * Booking rules + calendar helpers. Shared by server and client (no server-only imports).
 * All days and times are Calgary time (America/Edmonton).
 */
export const BOOKING_TZ = "America/Edmonton";
/** 20-minute calls at these start times, Monday–Friday. */
export const SLOTS = ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00"] as const;
/** How far ahead visitors can book. */
export const BOOKING_WINDOW_DAYS = 60;

export type BookingStatus = "pending" | "accepted" | "tentative" | "declined" | "cancelled";
export const ACTIVE_STATUSES: BookingStatus[] = ["pending", "accepted", "tentative"];

export interface Booking {
  id: string;
  day: string; // YYYY-MM-DD
  slot: string; // HH:MM
  durationMin: number;
  title: string;
  name: string;
  email: string;
  phone?: string | null;
  business?: string | null;
  topic?: string | null;
  notes?: string | null;
  meetingType: string;
  status: BookingStatus;
  source: string;
}

/** Public availability: only which slots are taken, never who booked them. */
export interface Availability {
  today: string;
  lastDay: string;
  taken: Record<string, string[]>; // day -> taken slots
  blocked: string[];
}

export type DayStatus = "available" | "booked" | "full" | "closed";

export const DAY_STATUS_LABEL: Record<DayStatus, string> = {
  available: "Available",
  booked: "Some times booked",
  full: "Fully booked",
  closed: "Closed",
};

/** Today's date in Calgary as YYYY-MM-DD. */
export function todayInCalgary(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: BOOKING_TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

const toUTC = (day: string) => {
  const [y, m, d] = day.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
};
export const fmtDay = (dt: Date) => dt.toISOString().slice(0, 10);
export const addDays = (day: string, n: number) => {
  const dt = toUTC(day);
  dt.setUTCDate(dt.getUTCDate() + n);
  return fmtDay(dt);
};
export const weekday = (day: string) => toUTC(day).getUTCDay(); // 0 = Sunday
export const isWeekend = (day: string) => [0, 6].includes(weekday(day));

export function prettyDay(day: string, opts: Intl.DateTimeFormatOptions = { weekday: "long", month: "long", day: "numeric" }) {
  return toUTC(day).toLocaleDateString("en-CA", { ...opts, timeZone: "UTC" });
}
export function prettySlot(slot: string) {
  const [h, m] = slot.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
}

/** Status of a day for the public booking calendar. */
export function publicDayStatus(day: string, a: Availability): DayStatus {
  if (day <= a.today || day > a.lastDay || isWeekend(day) || a.blocked.includes(day)) return "closed";
  const taken = a.taken[day]?.length ?? 0;
  if (taken >= SLOTS.length) return "full";
  return taken > 0 ? "booked" : "available";
}

export function freeSlots(day: string, a: Availability) {
  if (publicDayStatus(day, a) === "closed") return [];
  const taken = new Set(a.taken[day] ?? []);
  return SLOTS.filter((s) => !taken.has(s));
}

/** 6-week grid (Mon–Sun) for the month containing `monthStart` (YYYY-MM-01). */
export function monthGrid(monthStart: string) {
  const first = toUTC(monthStart);
  const offset = (first.getUTCDay() + 6) % 7; // Monday first
  const start = addDays(monthStart, -offset);
  return Array.from({ length: 42 }, (_, i) => addDays(start, i));
}
export const monthOf = (day: string) => day.slice(0, 7) + "-01";
export function shiftMonth(monthStart: string, n: number) {
  const dt = toUTC(monthStart);
  dt.setUTCMonth(dt.getUTCMonth() + n);
  return fmtDay(dt).slice(0, 7) + "-01";
}
export const monthLabel = (monthStart: string) => prettyDay(monthStart, { month: "long", year: "numeric" });
