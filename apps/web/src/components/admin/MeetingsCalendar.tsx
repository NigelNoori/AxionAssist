"use client";

import { useMemo, useState, useTransition } from "react";
import { Ban, Check, CircleHelp, Lock, LockOpen, Mail, Phone, Plus, Users, Video, X } from "lucide-react";
import { MonthCalendar } from "@/components/booking/MonthCalendar";
import { createMeeting, rsvpBooking, rsvpDay, setDayBlocked } from "@/lib/bookings/actions";
import { ACTIVE_STATUSES, SLOTS, isWeekend, monthOf, prettyDay, prettySlot, type Booking, type BookingStatus, type DayStatus } from "@/lib/bookings/config";

const STATUS_CHIP: Record<BookingStatus, { label: string; cls: string }> = {
  pending: { label: "Awaiting RSVP", cls: "bg-amber-400/15 text-amber-700 dark:text-amber-300" },
  accepted: { label: "Going", cls: "bg-[#00E5D1]/15 text-[#007A70] dark:text-[#5CFFF0]" },
  tentative: { label: "Maybe", cls: "bg-sky-500/15 text-sky-700 dark:text-sky-300" },
  declined: { label: "Declined", cls: "bg-slate-200 text-slate-600 dark:bg-[#1A1A22] dark:text-zinc-400" },
  cancelled: { label: "Cancelled", cls: "bg-slate-200 text-slate-600 dark:bg-[#1A1A22] dark:text-zinc-400" },
};
const TYPE_ICON = { video: Video, phone: Phone, in_person: Users } as Record<string, typeof Video>;
const TYPE_LABEL: Record<string, string> = { video: "Video", phone: "Phone", in_person: "In person" };
const input = "mt-1 w-full rounded-lg border border-[#D5E1E3] dark:border-[#22222C] bg-transparent px-3 py-2 text-sm outline-none focus:border-[#00E5D1]";

export function MeetingsCalendar({ initial, blocked: initialBlocked, today }: { initial: Booking[]; blocked: string[]; today: string }) {
  const [list, setList] = useState(initial);
  const [blocked, setBlocked] = useState(initialBlocked);
  const [month, setMonth] = useState(monthOf(today));
  const nextActive = initial.filter((b) => b.day >= today && ACTIVE_STATUSES.includes(b.status)).sort((a, b) => (a.day + a.slot).localeCompare(b.day + b.slot))[0];
  const [day, setDay] = useState<string>(nextActive?.day ?? today);
  const [adding, setAdding] = useState<string | null>(null);
  const [msg, setMsg] = useState("");
  const [busy, start] = useTransition();

  const byDay = useMemo(() => {
    const m: Record<string, Booking[]> = {};
    for (const b of list) (m[b.day] ??= []).push(b);
    return m;
  }, [list]);
  const active = (d: string) => (byDay[d] ?? []).filter((b) => ACTIVE_STATUSES.includes(b.status));
  const pendingOn = (d: string) => (byDay[d] ?? []).filter((b) => b.status === "pending");
  const dayStatus = (d: string): DayStatus => {
    if (blocked.includes(d) || isWeekend(d) || d < today) return "closed";
    const n = active(d).length;
    return n >= SLOTS.length ? "full" : n > 0 ? "booked" : "available";
  };

  const flash = (t: string) => { setMsg(t); setTimeout(() => setMsg(""), 2500); };
  const rsvp = (b: Booking, status: "accepted" | "tentative" | "declined") =>
    start(async () => {
      const r = await rsvpBooking(b.id, status);
      if (!r.ok) return flash(r.error);
      setList((all) => all.map((x) => (x.id === b.id ? { ...x, status } : x)));
      flash(status === "accepted" ? `Accepted — confirmation sent to ${b.name}` : status === "declined" ? `Declined — ${b.name} was told to pick another time` : "Marked as maybe");
    });
  const rsvpAll = (status: "accepted" | "declined") =>
    start(async () => {
      const r = await rsvpDay(day, status);
      if (!r.ok) return flash(r.error);
      setList((all) => all.map((x) => (x.day === day && x.status === "pending" ? { ...x, status } : x)));
      flash(status === "accepted" ? "All requests for this day accepted" : "All requests for this day declined");
    });
  const toggleBlock = () =>
    start(async () => {
      const isBlocked = blocked.includes(day);
      const r = await setDayBlocked(day, !isBlocked);
      if (!r.ok) return flash(r.error);
      setBlocked((b) => (isBlocked ? b.filter((x) => x !== day) : [...b, day]));
      flash(isBlocked ? "Day reopened for bookings" : "Day closed — visitors can't book it");
    });

  const dayList = (byDay[day] ?? []).slice().sort((a, b) => a.slot.localeCompare(b.slot));
  const upcoming = list.filter((b) => b.day >= today && ACTIVE_STATUSES.includes(b.status)).sort((a, b) => (a.day + a.slot).localeCompare(b.day + b.slot)).slice(0, 8);
  const isBlocked = blocked.includes(day);
  const pend = pendingOn(day);
  const st = dayStatus(day);

  return (
    <div className="space-y-6">
      {msg && <div role="status" className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-xl bg-[#0B1215] text-white dark:bg-white dark:text-[#0B1215] px-4 py-2.5 text-sm shadow-2xl">{msg}</div>}
      <div className="grid xl:grid-cols-[1.1fr_1fr] gap-6">
        <section className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] p-5">
          <MonthCalendar
            month={month}
            onMonth={setMonth}
            today={today}
            selected={day}
            onSelect={(d) => { setDay(d); setAdding(null); }}
            cell={(d) => {
              const s = dayStatus(d);
              const n = active(d).length;
              const p = pendingOn(d).length;
              return {
                status: s,
                selectable: true,
                badge: p ? String(p) : undefined,
                note: blocked.includes(d) ? "Blocked" : n ? `${n} booked` : isWeekend(d) || d < today ? undefined : "Open",
              };
            }}
            legend={[
              { status: "available", label: "Available" },
              { status: "booked", label: "Has bookings" },
              { status: "full", label: "Full" },
              { status: "closed", label: "Closed / blocked" },
            ]}
          />
          <p className="mt-3 text-xs text-slate-500 dark:text-zinc-400"><span className="inline-block w-4 h-4 rounded-full bg-amber-500 text-white text-[10px] font-bold leading-4 text-center align-middle">2</span> = requests waiting for your RSVP</p>
        </section>

        <section className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] flex flex-col">
          <header className="px-5 py-4 border-b border-[#D5E1E3] dark:border-[#22222C] flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold">{prettyDay(day)}</h2>
              <p className="text-xs text-slate-500 dark:text-zinc-400">
                {isBlocked ? "Closed for bookings" : isWeekend(day) ? "Weekend — not bookable by visitors" : `${active(day).length} of ${SLOTS.length} times booked`}{st === "full" ? " · Full" : ""}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {pend.length > 0 && (
                <>
                  <button disabled={busy} onClick={() => rsvpAll("accepted")} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#00E5D1] text-[#070709] text-xs font-semibold cursor-pointer disabled:opacity-60"><Check className="w-3.5 h-3.5" /> Accept all ({pend.length})</button>
                  <button disabled={busy} onClick={() => rsvpAll("declined")} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D5E1E3] dark:border-[#22222C] text-xs font-medium cursor-pointer disabled:opacity-60"><X className="w-3.5 h-3.5" /> Decline all</button>
                </>
              )}
              {!isWeekend(day) && day > today && (
                <button disabled={busy} onClick={toggleBlock} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D5E1E3] dark:border-[#22222C] text-xs font-medium cursor-pointer disabled:opacity-60">
                  {isBlocked ? <><LockOpen className="w-3.5 h-3.5" /> Reopen day</> : <><Lock className="w-3.5 h-3.5" /> Block day</>}
                </button>
              )}
            </div>
          </header>

          <ol className="divide-y divide-[#D5E1E3] dark:divide-[#22222C]">
            {SLOTS.map((slot) => {
              const here = dayList.filter((b) => b.slot === slot);
              const live = here.find((b) => ACTIVE_STATUSES.includes(b.status));
              const old = here.filter((b) => !ACTIVE_STATUSES.includes(b.status));
              return (
                <li key={slot} className="px-5 py-3 flex gap-4">
                  <span className="w-16 shrink-0 pt-0.5 text-xs font-mono text-slate-500 dark:text-zinc-400">{prettySlot(slot)}</span>
                  <div className="flex-1 min-w-0 space-y-2">
                    {live ? <BookingRow b={live} busy={busy} onRsvp={rsvp} /> : adding === slot ? (
                      <AddForm day={day} slot={slot} onCancel={() => setAdding(null)} onSaved={(b) => { setList((l) => [...l, b]); setAdding(null); flash("Meeting added"); }} />
                    ) : (
                      <div className="flex items-center justify-between text-sm text-slate-400 dark:text-zinc-500">
                        <span>{isBlocked ? "Blocked" : "Open"}</span>
                        {day >= today && <button onClick={() => setAdding(slot)} className="inline-flex items-center gap-1 text-xs font-medium text-[#008A7E] dark:text-[#00E5D1] cursor-pointer"><Plus className="w-3.5 h-3.5" /> Add meeting</button>}
                      </div>
                    )}
                    {old.map((b) => <BookingRow key={b.id} b={b} busy={busy} onRsvp={rsvp} faded />)}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      </div>

      <section className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12]">
        <h2 className="px-5 py-4 border-b border-[#D5E1E3] dark:border-[#22222C] text-sm font-semibold">Upcoming meetings</h2>
        <ul className="divide-y divide-[#D5E1E3] dark:divide-[#22222C]">
          {upcoming.map((b) => {
            const Icon = TYPE_ICON[b.meetingType] ?? Video;
            return (
              <li key={b.id}>
                <button onClick={() => { setDay(b.day); setMonth(monthOf(b.day)); }} className="w-full text-start px-5 py-3 flex items-center gap-3 text-sm hover:bg-slate-50 dark:hover:bg-[#111116] cursor-pointer">
                  <span className="w-9 h-9 rounded-lg bg-[#00E5D1]/12 text-[#008A7E] dark:text-[#00E5D1] flex items-center justify-center"><Icon className="w-4 h-4" /></span>
                  <span className="flex-1 min-w-0">
                    <span className="block font-medium truncate">{b.title} — {b.business || b.name}</span>
                    <span className="block text-xs text-slate-500 dark:text-zinc-400">{prettyDay(b.day, { weekday: "short", month: "short", day: "numeric" })} · {prettySlot(b.slot)} · {TYPE_LABEL[b.meetingType] ?? b.meetingType}</span>
                  </span>
                  <span className={`px-2 py-0.5 rounded-md text-[11px] font-medium ${STATUS_CHIP[b.status].cls}`}>{STATUS_CHIP[b.status].label}</span>
                </button>
              </li>
            );
          })}
          {upcoming.length === 0 && <li className="px-5 py-8 text-center text-sm text-slate-500">No upcoming meetings.</li>}
        </ul>
      </section>
    </div>
  );
}

function BookingRow({ b, busy, onRsvp, faded }: { b: Booking; busy: boolean; onRsvp: (b: Booking, s: "accepted" | "tentative" | "declined") => void; faded?: boolean }) {
  const chip = STATUS_CHIP[b.status];
  const Icon = TYPE_ICON[b.meetingType] ?? Video;
  const btn = (s: "accepted" | "tentative" | "declined", label: string, I: typeof Check, on: boolean) => (
    <button disabled={busy || on} onClick={() => onRsvp(b, s)} aria-pressed={on}
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border cursor-pointer disabled:cursor-default ${on ? "bg-[#0B1215] text-white border-[#0B1215] dark:bg-white dark:text-[#0B1215]" : "border-[#D5E1E3] dark:border-[#22222C] hover:border-[#00A898]"}`}>
      <I className="w-3.5 h-3.5" /> {label}
    </button>
  );
  return (
    <div className={`rounded-xl border border-[#D5E1E3] dark:border-[#22222C] p-3 ${faded ? "opacity-55" : ""}`}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="text-sm font-medium">{b.title} — {b.business || b.name}</div>
          <div className="text-xs text-slate-500 dark:text-zinc-400 flex flex-wrap gap-x-3 gap-y-0.5 mt-0.5">
            <span className="inline-flex items-center gap-1"><Icon className="w-3 h-3" />{TYPE_LABEL[b.meetingType] ?? b.meetingType}</span>
            <span>{b.name}</span>
            <a href={`mailto:${b.email}`} className="inline-flex items-center gap-1 hover:underline"><Mail className="w-3 h-3" />{b.email}</a>
            {b.phone && <a href={`tel:${b.phone.replace(/[^\d+]/g, "")}`} className="inline-flex items-center gap-1 hover:underline"><Phone className="w-3 h-3" />{b.phone}</a>}
          </div>
          {b.topic && <div className="mt-1 text-xs">Interested in: <b>{b.topic}</b></div>}
          {b.notes && <div className="mt-1 text-xs text-slate-600 dark:text-zinc-400">“{b.notes}”</div>}
        </div>
        <span className={`px-2 py-0.5 rounded-md text-[11px] font-medium ${chip.cls}`}>{chip.label}</span>
      </div>
      {b.status !== "cancelled" && (
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-mono uppercase tracking-wide text-slate-400 me-1">RSVP</span>
          {btn("accepted", "Accept", Check, b.status === "accepted")}
          {btn("tentative", "Maybe", CircleHelp, b.status === "tentative")}
          {btn("declined", "Decline", Ban, b.status === "declined")}
        </div>
      )}
    </div>
  );
}

function AddForm({ day, slot, onCancel, onSaved }: { day: string; slot: string; onCancel: () => void; onSaved: (b: Booking) => void }) {
  const [err, setErr] = useState("");
  const [pending, start] = useTransition();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const v = (k: string) => String(f.get(k) ?? "");
        start(async () => {
          const data = { day, slot: slot as (typeof SLOTS)[number], title: v("title"), meetingType: v("meetingType") as "video", name: v("name"), email: v("email"), phone: v("phone"), business: v("business"), notes: v("notes") };
          const r = await createMeeting(data);
          if (!r.ok) return setErr(r.error);
          onSaved({ id: r.id ?? `local-${Date.now()}`, durationMin: 20, status: "accepted", source: "admin", topic: null, ...data });
        });
      }}
      className="rounded-xl border border-[#00A898]/40 bg-[#00E5D1]/5 p-3 space-y-2"
    >
      <div className="grid sm:grid-cols-2 gap-2">
        <label className="text-xs font-medium">Meeting
          <select name="title" className={input}><option>Discovery call</option><option>Website review</option><option>Assistant training session</option><option>Monthly check-in</option><option>Proposal walkthrough</option></select>
        </label>
        <label className="text-xs font-medium">Where
          <select name="meetingType" className={input}><option value="video">Video</option><option value="phone">Phone</option><option value="in_person">In person</option></select>
        </label>
        <label className="text-xs font-medium">Contact name<input name="name" required className={input} /></label>
        <label className="text-xs font-medium">Business<input name="business" className={input} /></label>
        <label className="text-xs font-medium">Email<input name="email" type="email" required className={input} /></label>
        <label className="text-xs font-medium">Phone<input name="phone" className={input} /></label>
      </div>
      <label className="block text-xs font-medium">Notes<input name="notes" className={input} /></label>
      {err && <p role="alert" className="text-xs text-rose-600">{err}</p>}
      <div className="flex gap-2">
        <button disabled={pending} className="px-3 py-1.5 rounded-lg bg-[#00E5D1] text-[#070709] text-xs font-semibold cursor-pointer disabled:opacity-60">Add — {prettySlot(slot)}</button>
        <button type="button" onClick={onCancel} className="px-3 py-1.5 rounded-lg border border-[#D5E1E3] dark:border-[#22222C] text-xs cursor-pointer">Cancel</button>
      </div>
    </form>
  );
}
