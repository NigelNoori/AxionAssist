import Link from "next/link";
import { Bot, Plus } from "lucide-react";
import { Badge, Button, PageHeader, Panel, Table, Td } from "@/components/dashboard/ui";
import { AGENTS, RUNS } from "@/lib/demo-data";
import { findModel } from "@/lib/ai/models";

export const metadata = { title: "Agents" };

export default function AgentsPage() {
  return (
    <>
      <PageHeader
        title="Agents"
        description="Autonomous workflows that run on triggers, schedules or chat — with logs, costs and approvals."
        actions={<Button href="/dashboard/agents/new" variant="primary"><Plus className="w-4 h-4" /> New agent</Button>}
      />
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {AGENTS.map((a) => (
          <Link key={a.id} href={`/dashboard/agents/${a.id}`} className="group rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] p-5 hover:border-[#00E5D1]/60 transition-colors">
            <div className="flex items-start justify-between">
              <span className="w-10 h-10 rounded-xl bg-[#00E5D1]/10 border border-[#00E5D1]/25 flex items-center justify-center"><Bot className="w-5 h-5 text-[#008A7E] dark:text-[#00E5D1]" /></span>
              <Badge>{a.status}</Badge>
            </div>
            <h2 className="mt-4 font-heading text-lg font-semibold">{a.name}</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400 line-clamp-2">{a.description}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {a.tools.map((t) => <span key={t} className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#16161D] text-[11px] font-mono">{t}</span>)}
            </div>
            <div className="mt-4 pt-4 border-t border-[#D5E1E3] dark:border-[#22222C] grid grid-cols-3 text-xs">
              <div><div className="text-slate-500 dark:text-zinc-500">Runs</div><div className="font-semibold tabular-nums">{a.runs.toLocaleString("en-CA")}</div></div>
              <div><div className="text-slate-500 dark:text-zinc-500">Success</div><div className="font-semibold tabular-nums">{a.successRate ? `${a.successRate}%` : "—"}</div></div>
              <div><div className="text-slate-500 dark:text-zinc-500">Model</div><div className="font-semibold truncate">{findModel(a.model)?.label ?? a.model}</div></div>
            </div>
          </Link>
        ))}
      </div>
      <Panel title="Recent runs" className="mt-6" padded={false}>
        <Table head={["Run", "Agent", "Status", "Trigger", "Duration", "Credits", "Started"]}>
          {RUNS.map((r) => (
            <tr key={r.id} className="hover:bg-slate-50 dark:hover:bg-[#121218]">
              <Td className="font-mono text-xs">{r.id}</Td>
              <Td>{r.agent}</Td>
              <Td><Badge>{r.status}</Badge></Td>
              <Td className="font-mono text-xs">{r.trigger}</Td>
              <Td className="tabular-nums">{r.duration}</Td>
              <Td className="tabular-nums">{r.credits}</Td>
              <Td className="text-slate-500">{r.started}</Td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}
