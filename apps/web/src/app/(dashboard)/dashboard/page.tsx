import Link from "next/link";
import { ArrowRight, CalendarCheck, Globe, Star } from "lucide-react";
import { Badge, Button, PageHeader, Panel, StatCard } from "@/components/dashboard/ui";
import { TrendArea } from "@/components/dashboard/charts";
import { ChannelIcon, CHANNEL_LABEL } from "@/components/client/ChannelIcon";
import { getViewer } from "@/lib/auth/session";
import { ACTIVITY_SERIES, BOOKINGS, CLIENT_STATS, INBOX, REVIEW_STATS, WEBSITE_PROJECT } from "@/lib/demo-data";

export const metadata = { title: "Overview" };

export default async function OverviewPage() {
  const viewer = await getViewer();
  const first = viewer.user.name.split(" ")[0];
  const needsReply = INBOX.filter((m) => m.status !== "handled");
  return (
    <>
      <PageHeader
        title={`Good to see you, ${first}`}
        description="What your website and AI assistants did for your business in the last 30 days."
        actions={<Button href="/dashboard/inbox" variant="primary">Open inbox</Button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {CLIENT_STATS.map((s) => <StatCard key={s.label} {...s} />)}
      </div>

      <div className="mt-6 grid lg:grid-cols-[1.5fr_1fr] gap-6">
        <Panel title="Conversations handled per day">
          <TrendArea data={ACTIVITY_SERIES} x="date" y="conversations" unit="conversations" />
          <p className="mt-3 text-xs text-slate-500 dark:text-zinc-400">Calls, texts and chats answered by your assistants (including after hours).</p>
        </Panel>

        <Panel title={`Needs your attention (${needsReply.length})`} action={<Link href="/dashboard/inbox" className="text-xs text-[#007A70] dark:text-[#00E5D1]">View all</Link>} padded={false}>
          <ul className="divide-y divide-[#D5E1E3] dark:divide-[#22222C]">
            {needsReply.map((m) => (
              <li key={m.id}>
                <Link href={`/dashboard/inbox#${m.id}`} className="flex gap-3 px-5 py-3.5 hover:bg-slate-50 dark:hover:bg-[#111116]">
                  <span className="mt-0.5 w-8 h-8 shrink-0 rounded-lg bg-[#00E5D1]/12 text-[#007A70] dark:text-[#00E5D1] flex items-center justify-center"><ChannelIcon channel={m.channel} /></span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2 text-sm font-medium"><span className="truncate">{m.from}</span><Badge>{m.status}</Badge></span>
                    <span className="block text-xs text-slate-500 dark:text-zinc-400 truncate">{CHANNEL_LABEL[m.channel]} · {m.preview}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <div className="mt-6 grid md:grid-cols-3 gap-6">
        <Panel title={<span className="inline-flex items-center gap-2"><CalendarCheck className="w-4 h-4" /> Upcoming bookings</span>} action={<Link href="/dashboard/leads" className="text-xs text-[#007A70] dark:text-[#00E5D1]">All</Link>}>
          <ul className="space-y-3 text-sm">
            {BOOKINGS.slice(0, 3).map((b) => (
              <li key={b.id}>
                <div className="font-medium">{b.customer} · {b.service}</div>
                <div className="text-xs text-slate-500 dark:text-zinc-400">{b.when} · {b.area}</div>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title={<span className="inline-flex items-center gap-2"><Star className="w-4 h-4" /> Google reviews</span>} action={<Link href="/dashboard/reviews" className="text-xs text-[#007A70] dark:text-[#00E5D1]">Reply</Link>}>
          <div className="flex items-end gap-2">
            <span className="font-heading text-4xl font-semibold tabular-nums">{REVIEW_STATS.rating}</span>
            <span className="pb-1.5 text-amber-500" aria-hidden>★★★★★</span>
          </div>
          <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">{REVIEW_STATS.total} reviews · <b className="text-[#007A70] dark:text-[#00E5D1]">+{REVIEW_STATS.newThisMonth}</b> this month</p>
          <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">{REVIEW_STATS.requestsSent} review requests sent automatically</p>
        </Panel>

        <Panel title={<span className="inline-flex items-center gap-2"><Globe className="w-4 h-4" /> Your website</span>} action={<Link href="/dashboard/website" className="text-xs text-[#007A70] dark:text-[#00E5D1]">Details</Link>}>
          <div className="text-sm font-medium">{WEBSITE_PROJECT.name}</div>
          <div className="mt-3 h-2 rounded-full bg-[#D5E1E3] dark:bg-[#22222C] overflow-hidden">
            <div className="h-full bg-gradient-to-r from-[#008A7E] to-[#00E5D1]" style={{ width: `${WEBSITE_PROJECT.progress}%` }} />
          </div>
          <div className="mt-2 flex justify-between text-xs text-slate-500 dark:text-zinc-400"><span>Stage: <b className="text-[#0B1215] dark:text-white">{WEBSITE_PROJECT.stage}</b></span><span>{WEBSITE_PROJECT.progress}%</span></div>
          <Link href="/dashboard/website" className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#007A70] dark:text-[#00E5D1]">Review your preview <ArrowRight className="w-3.5 h-3.5" /></Link>
        </Panel>
      </div>
    </>
  );
}
