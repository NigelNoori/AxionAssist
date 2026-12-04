import Link from "next/link";
import { AlertTriangle, Bot, CalendarDays, Inbox } from "lucide-react";
import { Badge, Button, PageHeader, Panel, StatCard } from "@/components/dashboard/ui";
import { TrendArea } from "@/components/dashboard/charts";
import { requireAdmin } from "@/lib/admin/session";
import { ADMIN_STATS, ALL_REQUESTS, BUILDS, CLIENT_AGENTS, USAGE_SERIES } from "@/lib/demo-data";
import { ACTIVE_STATUSES, addDays, prettyDay, prettySlot, todayInCalgary } from "@/lib/bookings/config";
import { listBookings } from "@/lib/bookings/data";

export const metadata = { title: "Overview" };

export default async function AdminOverview({ searchParams }: { searchParams: Promise<{ denied?: string }> }) {
  const admin = await requireAdmin();
  const { denied } = await searchParams;
  const open = ALL_REQUESTS.filter((r) => r.status !== "done");
  const attention = CLIENT_AGENTS.filter((a) => a.attention > 0);
  const inProgress = BUILDS.filter((b) => b.stage !== "Launched");
  const today = todayInCalgary();
  const { bookings } = await listBookings(today, addDays(today, 14));
  const upcomingMeetings = bookings.filter((b) => ACTIVE_STATUSES.includes(b.status)).slice(0, 5);
  const awaitingRsvp = bookings.filter((b) => b.status === "pending").length;

  return (
    <>
      {denied && (
        <div role="alert" className="mb-6 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm">You don’t have access to that section.</div>
      )}
      <PageHeader
        title={`Welcome back, ${admin.name}`}
        description="Everything across Oculon Studio: clients, builds, agents, sales and revenue."
        actions={<Button href="/admin/requests" variant="primary">Answer requests ({open.length})</Button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {ADMIN_STATS.map((s) => <StatCard key={s.label} {...s} />)}
      </div>

      <div className="mt-6 grid lg:grid-cols-2 gap-6">
        <Panel title={<span className="inline-flex items-center gap-2"><Inbox className="w-4 h-4" /> Client requests</span>} action={<Link href="/admin/requests" className="text-xs text-[#007A70] dark:text-[#00E5D1]">Open inbox</Link>} padded={false}>
          <ul className="divide-y divide-[#D5E1E3] dark:divide-[#22222C]">
            {open.map((r) => (
              <li key={r.id} className="px-5 py-3 flex items-center gap-3 text-sm">
                <div className="min-w-0 flex-1"><div className="font-medium truncate">{r.subject}</div><div className="text-xs text-slate-500 dark:text-zinc-400">{r.client} · {r.updated}</div></div>
                <Badge tone={r.priority === "high" ? "failed" : r.status === "in progress" ? "running" : "new"}>{r.priority === "high" ? "high" : r.status}</Badge>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title={<span className="inline-flex items-center gap-2"><AlertTriangle className="w-4 h-4" /> Agents needing attention</span>} action={<Link href="/admin/agents" className="text-xs text-[#007A70] dark:text-[#00E5D1]">All agents</Link>} padded={false}>
          <ul className="divide-y divide-[#D5E1E3] dark:divide-[#22222C]">
            {attention.map((a) => (
              <li key={a.id}>
                <Link href={`/admin/agents/${a.id}`} className="px-5 py-3 flex items-center gap-3 text-sm hover:bg-slate-50 dark:hover:bg-[#111116]">
                  <Bot className="w-4 h-4 text-[#007A70] dark:text-[#00E5D1]" />
                  <div className="min-w-0 flex-1"><div className="font-medium truncate">{a.client} · {a.name}</div><div className="text-xs text-slate-500 dark:text-zinc-400">{a.attention} conversation{a.attention > 1 ? "s" : ""} flagged · {a.lastActivity}</div></div>
                  <Badge>{a.status}</Badge>
                </Link>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Builds in progress" action={<Link href="/admin/builds" className="text-xs text-[#007A70] dark:text-[#00E5D1]">Board</Link>}>
          <ul className="space-y-3.5">
            {inProgress.map((b) => (
              <li key={b.id} className="text-sm">
                <div className="flex justify-between gap-3"><span className="truncate"><b>{b.client}</b> · {b.item}</span><span className="text-xs text-slate-500 shrink-0">{b.stage} · due {b.due}</span></div>
                <div className="mt-1.5 h-1.5 rounded-full bg-[#D5E1E3] dark:bg-[#22222C] overflow-hidden"><div className="h-full bg-[#00A898] dark:bg-[#00E5D1]" style={{ width: `${b.progress}%` }} /></div>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Revenue per day (CAD)">
            <TrendArea data={USAGE_SERIES} x="date" y="revenue" unit="$" />
          </Panel>
        <Panel className="lg:col-span-2" title={<span className="inline-flex items-center gap-2"><CalendarDays className="w-4 h-4" /> Upcoming meetings</span>} action={<Link href="/admin/meetings" className="text-xs text-[#007A70] dark:text-[#00E5D1]">Schedule</Link>}>
            <ul className="space-y-3 text-sm">
              {upcomingMeetings.map((m) => (
                <li key={m.id}>
                  <div className="font-medium">{m.title} — {m.business || m.name}</div>
                  <div className="text-xs text-slate-500 dark:text-zinc-400">{prettyDay(m.day, { weekday: "short", month: "short", day: "numeric" })} · {prettySlot(m.slot)}{m.status === "pending" ? " · awaiting RSVP" : ""}</div>
                </li>
              ))}
            </ul>
          </Panel>
      </div>
    </>
  );
}
