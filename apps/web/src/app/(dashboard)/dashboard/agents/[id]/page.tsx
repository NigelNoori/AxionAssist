import { notFound } from "next/navigation";
import { Pencil, Play } from "lucide-react";
import { Badge, Button, PageHeader, Panel, StatCard, Table, Td } from "@/components/dashboard/ui";
import { RunLogViewer } from "@/components/dashboard/RunLogViewer";
import { getViewer } from "@/lib/auth/session";
import { AGENTS, RUNS, RUN_LOGS } from "@/lib/demo-data";
import { findModel } from "@/lib/ai/models";

export const metadata = { title: "Agent" };

export default async function AgentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const agent = AGENTS.find((a) => a.id === id);
  if (!agent) notFound();
  const viewer = await getViewer();
  const runs = RUNS.filter((r) => r.agent === agent.name);
  const latest = runs[0]?.id ?? "run_demo";

  return (
    <>
      <PageHeader
        title={agent.name}
        description={agent.description}
        actions={
          <>
            <Button href={`/dashboard/agents/${agent.id}/builder`}><Pencil className="w-4 h-4" /> Edit flow</Button>
            <Button variant="primary"><Play className="w-4 h-4" /> Run now</Button>
          </>
        }
      />
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Status" value={agent.status[0].toUpperCase() + agent.status.slice(1)} />
        <StatCard label="Total runs" value={agent.runs.toLocaleString("en-CA")} />
        <StatCard label="Success rate" value={agent.successRate ? `${agent.successRate}%` : "—"} />
        <StatCard label="Model" value={findModel(agent.model)?.label ?? agent.model} />
      </div>
      <div className="mt-6 grid xl:grid-cols-5 gap-6">
        <div className="xl:col-span-3">
          <h2 className="text-sm font-semibold mb-3">Live logs · latest run</h2>
          <RunLogViewer runId={latest} demoLogs={RUN_LOGS} demo={viewer.demo} />
        </div>
        <Panel title="Configuration" className="xl:col-span-2">
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between gap-4"><dt className="text-slate-500 dark:text-zinc-400">Trigger</dt><dd className="font-mono text-xs">{agent.trigger}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-slate-500 dark:text-zinc-400">Tools</dt><dd className="text-right">{agent.tools.join(", ")}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-slate-500 dark:text-zinc-400">Approvals</dt><dd>Required for emails &amp; merges</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-slate-500 dark:text-zinc-400">Budget</dt><dd className="tabular-nums">500 credits / run max</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-slate-500 dark:text-zinc-400">Last run</dt><dd>{agent.lastRun}</dd></div>
          </dl>
        </Panel>
      </div>
      <Panel title="Run history" className="mt-6" padded={false}>
        {runs.length ? (
          <Table head={["Run", "Status", "Trigger", "Duration", "Credits", "Started"]}>
            {runs.map((r) => (
              <tr key={r.id}>
                <Td className="font-mono text-xs">{r.id}</Td>
                <Td><Badge>{r.status}</Badge></Td>
                <Td className="font-mono text-xs">{r.trigger}</Td>
                <Td className="tabular-nums">{r.duration}</Td>
                <Td className="tabular-nums">{r.credits}</Td>
                <Td className="text-slate-500">{r.started}</Td>
              </tr>
            ))}
          </Table>
        ) : (
          <p className="p-5 text-sm text-slate-500">No runs yet. Press “Run now” to start one.</p>
        )}
      </Panel>
    </>
  );
}
