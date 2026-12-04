"use client";

import { useMemo, useState } from "react";
import { CalendarCheck, Clock, Loader2, Video } from "lucide-react";
import { MonthCalendar } from "./MonthCalendar";
import { SmsConsent } from "@/components/site/SmsConsent";
import { requestBooking } from "@/lib/bookings/actions";
import { SLOTS, freeSlots, monthOf, prettyDay, prettySlot, publicDayStatus, type Availability } from "@/lib/bookings/config";

const input = "mt-1 w-full rounded-xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0B0B10] px-3.5 py-2.5 text-sm outline-none focus:border-[#008A7E] dark:focus:border-[#00E5D1]";

export function BookingWidget({ availability, topics }: { availability: Availability; topics: string[] }) {
  const [a, setA] = useState(availability);
  const [month, setMonth] = useState(monthOf(availability.today));
  const [day, setDay] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ day: string; slot: string } | null>(null);

  const slots = useMemo(() => (day ? freeSlots(day, a) : []), [day, a]);

  if (done) {
    return (
      <div className="rounded-2xl border border-[#00A898]/40 bg-[#00E5D1]/8 p-8 text-center">
        <CalendarCheck className="w-10 h-10 mx-auto text-[#008A7E] dark:text-[#00E5D1]" />
        <h3 className="mt-4 font-heading text-2xl font-semibold">Request sent!</h3>
        <p className="mt-2 text-slate-600 dark:text-zinc-400">
          We’re holding <b>{prettyDay(done.day)}</b> at <b>{prettySlot(done.slot)}</b> for you. You’ll get an email once we confirm — usually within a few hours.
        </p>
        <button onClick={() => { setDone(null); setDay(null); setSlot(null); }} className="mt-6 text-sm font-medium text-[#008A7E] dark:text-[#00E5D1] cursor-pointer">Book another time</button>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-[1.15fr_1fr] gap-6">
      <section className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] p-5 sm:p-6">
        <h2 className="font-semibold mb-4">1. Pick a day</h2>
        <MonthCalendar
          month={month}
          onMonth={setMonth}
          today={a.today}
          selected={day}
          onSelect={(d) => { setDay(d); setSlot(null); setError(""); }}
          canPrev={month > monthOf(a.today)}
          canNext={month < monthOf(a.lastDay)}
          cell={(d) => {
            const status = publicDayStatus(d, a);
            const left = SLOTS.length - (a.taken[d]?.length ?? 0);
            return { status, selectable: status === "available" || status === "booked", note: status === "available" ? "Open" : status === "booked" ? `${left} left` : status === "full" ? "Full" : undefined };
          }}
          legend={[
            { status: "available", label: "Available" },
            { status: "booked", label: "Some times booked" },
            { status: "full", label: "Fully booked" },
            { status: "closed", label: "Closed / weekend" },
          ]}
        />
      </section>

      <section className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] p-5 sm:p-6">
        <h2 className="font-semibold">2. Pick a time</h2>
        {!day ? (
          <p className="mt-3 text-sm text-slate-500 dark:text-zinc-400">Choose a highlighted day on the calendar. Times are Calgary time (MT) — outside Alberta? We’ll confirm the time in your time zone.</p>
        ) : (
          <>
            <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">{prettyDay(day)} · 15-minute video or phone call</p>
            <div className="mt-3 grid grid-cols-3 sm:grid-cols-4 gap-2">
              {SLOTS.map((s) => {
                const free = slots.includes(s);
                return (
                  <button key={s} type="button" disabled={!free} onClick={() => setSlot(s)} aria-pressed={slot === s}
                    className={`px-2 py-2 rounded-lg border text-sm font-medium tabular-nums cursor-pointer disabled:cursor-not-allowed disabled:line-through disabled:opacity-40 ${slot === s ? "bg-[#00E5D1] border-[#00E5D1] text-[#070709]" : "border-[#D5E1E3] dark:border-[#22222C] hover:border-[#00A898]"}`}>
                    {prettySlot(s)}
                  </button>
                );
              })}
            </div>
          </>
        )}

        {day && slot && (
          <form
            className="mt-6 space-y-3"
            onSubmit={async (e) => {
              e.preventDefault();
              setPending(true);
              setError("");
              const f = new FormData(e.currentTarget);
              const res = await requestBooking({
                day, slot: slot as (typeof SLOTS)[number],
                name: String(f.get("name") ?? ""), email: String(f.get("email") ?? ""), phone: String(f.get("phone") ?? ""),
                business: String(f.get("business") ?? ""), topic: String(f.get("topic") ?? ""), notes: String(f.get("notes") ?? ""),
                website: String(f.get("website") ?? ""),
                smsConsent: f.get("smsConsent") === "yes",
              });
              setPending(false);
              if (!res.ok) { setError(res.error); return; }
              setA((x) => ({ ...x, taken: { ...x.taken, [day]: [...(x.taken[day] ?? []), slot] } }));
              setDone({ day, slot });
            }}
          >
            <h2 className="font-semibold">3. Your details</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              <label className="block text-sm">Your name<input name="name" required autoComplete="name" className={input} /></label>
              <label className="block text-sm">Business name<input name="business" autoComplete="organization" className={input} /></label>
              <label className="block text-sm">Email<input name="email" type="email" required autoComplete="email" className={input} /></label>
              <label className="block text-sm">Phone<input name="phone" type="tel" autoComplete="tel" className={input} /></label>
            </div>
            <SmsConsent />
            <label className="block text-sm">Interested in
              <select name="topic" className={input} defaultValue="">
                <option value="">Not sure yet</option>
                {topics.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
            <label className="block text-sm">Anything we should know? (optional)<textarea name="notes" rows={3} className={input} /></label>
            <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            {error && <p role="alert" className="text-sm text-rose-600 dark:text-rose-400">{error}</p>}
            <button disabled={pending} className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#00E5D1] text-[#070709] text-sm font-semibold hover:bg-[#26F7E5] disabled:opacity-60 cursor-pointer">
              {pending ? <Loader2 className="w-4 h-4 animate-spin" /> : <CalendarCheck className="w-4 h-4" />} Request {prettySlot(slot)} on {prettyDay(day, { month: "short", day: "numeric" })}
            </button>
            <p className="flex items-center gap-3 text-xs text-slate-500 dark:text-zinc-400"><Clock className="w-3.5 h-3.5" /> 15 minutes <Video className="w-3.5 h-3.5 ms-2" /> Video or phone · free, no obligation</p>
          </form>
        )}
      </section>
    </div>
  );
}
