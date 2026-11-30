import Link from "next/link";
import { ArrowUpRight, Bot, GitPullRequest, Mail, Rocket, UserPlus } from "lucide-react";
import { Badge, Button, PageHeader, Panel, StatCard } from "@/components/dashboard/ui";
import { SimpleBars, TrendArea } from "@/components/dashboard/charts";
import { getViewer } from "@/lib/auth/session";
import { ACTIVITY, AGENTS, MODEL_SPLIT, OVERVIEW_STATS, USAGE_SERIES } from "@/lib/demo-data";

const ICONS = { bot: Bot, git: GitPullRequest, rocket: Rocket, mail: Mail, user: UserPlus } as const;

export const metadata = { title: "Overview" };

export default async function OverviewPage({ searchParams }: { searchParams: Promise<{ welcome?: string }> }) {
  const viewer = await getViewer();
  const { welcome } = await searchParams;
  const first = viewer.user.name.split(" ")[0];
  return (
    <>
      {welcome && (
        <div className="mb-6 rounded-2xl border border-[#00E5D1]/40 bg-[#00E5D1]/10 p-5 text-sm">
          <b>Welcome to Axion Assist, {first}!</b> Start with a chat, or create your first agent from a template.
        </div>
      )}
      <PageHeader
        title={`Good to see you, ${first}`}
        description="Here’s what your agents, sites and campaigns did in the last 30 days."
        actions={
          <>
            <Button href="/dashboard/chat">New chat</Button>
            <Button href="/dashboard/agents/new" variant="primary">New agent</Button>
          </>
        }
      />
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {OVERVIEW_STATS.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>
      <div className="mt-6 grid xl:grid-cols-3 gap-6">
        <Panel title="AI credits used per day" className="xl:col-span-2" action={<span className="font-mono text-xs text-slate-500">Nov 2026</span>}>
          <TrendArea data={USAGE_SERIES} x="date" y="credits" unit="credits" />
        </Panel>
        <Panel title="Usage by model (%)">
          <SimpleBars data={MODEL_SPLIT} x="name" y="value" unit="%" horizontal height={260} />
        </Panel>
      </div>
      <div className="mt-6 grid xl:grid-cols-3 gap-6">
        <Panel title="Agents" className="xl:col-span-2" action={<Link href="/dashboard/agents" className="text-xs text-[#008A7E] dark:text-[#00E5D1]">View all</Link>} padded={false}>
          <ul className="divide-y divide-[#D5E1E3] dark:divide-[#22222C]">
            {AGENTS.slice(0, 4).map((a) => (
              <li key={a.id}>
                <Link href={`/dashboard/agents/${a.id}`} className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50 dark:hover:bg-[#121218]">
                  <span className="w-9 h-9 rounded-xl bg-[#00E5D1]/10 border border-[#00E5D1]/25 flex items-center justify-center"><Bot className="w-4 h-4 text-[#008A7E] dark:text-[#00E5D1]" /></span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium">{a.name}</div>
                    <div className="text-xs text-slate-500 dark:text-zinc-400 truncate">{a.trigger} · last run {a.lastRun}</div>
                  </div>
                  <Badge>{a.status}</Badge>
                  <ArrowUpRight className="w-4 h-4 text-slate-400" />
                </Link>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Recent activity" padded={false}>
          <ul className="divide-y divide-[#D5E1E3] dark:divide-[#22222C]">
            {ACTIVITY.map((a) => {
              const Icon = ICONS[a.icon as keyof typeof ICONS];
              return (
                <li key={a.id} className="flex gap-3 px-5 py-3.5">
                  <Icon className="w-4 h-4 mt-0.5 shrink-0 text-[#008A7E] dark:text-[#00E5D1]" />
                  <div>
                    <div className="text-sm">{a.text}</div>
                    <div className="text-xs text-slate-500 dark:text-zinc-500">{a.time}</div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Panel>
      </div>
    </>
  );
}
