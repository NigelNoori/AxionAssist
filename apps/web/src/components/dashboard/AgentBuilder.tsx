"use client";

import "@xyflow/react/dist/style.css";
import { useCallback, useMemo, useState } from "react";
import {
  addEdge,
  Background,
  BackgroundVariant,
  Controls,
  Handle,
  MiniMap,
  Position,
  ReactFlow,
  useEdgesState,
  useNodesState,
  type Connection,
  type Edge,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import { Brain, Database, GitBranch, Play, Plus, Save, Wrench, Zap } from "lucide-react";
import { MODELS } from "@/lib/ai/models";
import { useTheme } from "@/components/theme/ThemeProvider";

type Kind = "trigger" | "tool" | "memory" | "model" | "condition";
type AxionNodeData = { kind: Kind; label: string; detail: string };
type AxionNode = Node<AxionNodeData, "axion">;

const KIND_META: Record<Kind, { icon: typeof Zap; label: string }> = {
  trigger: { icon: Zap, label: "Trigger" },
  tool: { icon: Wrench, label: "Tool" },
  memory: { icon: Database, label: "Memory" },
  model: { icon: Brain, label: "Model" },
  condition: { icon: GitBranch, label: "Condition" },
};

function AxionNodeView({ data, selected }: NodeProps<AxionNode>) {
  const meta = KIND_META[data.kind];
  const Icon = meta.icon;
  return (
    <div
      className={`min-w-[170px] rounded-2xl border bg-white dark:bg-[#111116] px-4 py-3 shadow-lg transition-colors ${
        selected ? "border-[#00E5D1] shadow-[0_0_0_3px_rgba(0,229,209,0.2)]" : "border-[#D5E1E3] dark:border-[#2A2A38]"
      }`}
    >
      {data.kind !== "trigger" && <Handle type="target" position={Position.Left} className="!w-2.5 !h-2.5 !bg-[#00E5D1] !border-0" />}
      <div className="flex items-center gap-2.5">
        <span className={`w-8 h-8 rounded-lg flex items-center justify-center ${data.kind === "model" ? "bg-[#00E5D1] text-[#070709]" : "bg-[#00E5D1]/12 text-[#008A7E] dark:text-[#00E5D1]"}`}>
          <Icon className="w-4 h-4" />
        </span>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wide text-slate-500 dark:text-zinc-500">{meta.label}</div>
          <div className="text-sm font-semibold leading-tight">{data.label}</div>
        </div>
      </div>
      <div className="mt-2 text-[11px] text-slate-500 dark:text-zinc-400">{data.detail}</div>
      <Handle type="source" position={Position.Right} className="!w-2.5 !h-2.5 !bg-[#00E5D1] !border-0" />
    </div>
  );
}

const nodeTypes = { axion: AxionNodeView };

const PALETTE: { kind: Kind; label: string; detail: string }[] = [
  { kind: "trigger", label: "Incoming call", detail: "Business phone number" },
  { kind: "trigger", label: "Missed call", detail: "Text back in seconds" },
  { kind: "trigger", label: "Website chat", detail: "Chat widget" },
  { kind: "trigger", label: "New Google review", detail: "Business Profile" },
  { kind: "trigger", label: "New DM or comment", detail: "Instagram · Facebook" },
  { kind: "model", label: "Answer & qualify", detail: "AI model" },
  { kind: "memory", label: "Business info", detail: "Hours · prices · FAQs" },
  { kind: "condition", label: "Open now?", detail: "Business hours" },
  { kind: "condition", label: "Emergency?", detail: "Urgent keywords" },
  { kind: "tool", label: "Book appointment", detail: "Google Calendar" },
  { kind: "tool", label: "Send text", detail: "SMS" },
  { kind: "tool", label: "Send email", detail: "Email" },
  { kind: "tool", label: "Transfer call", detail: "To owner's cell" },
  { kind: "tool", label: "Request review", detail: "Google review link" },
  { kind: "tool", label: "Reply on social", detail: "Instagram · Facebook" },
  { kind: "tool", label: "Schedule post", detail: "After owner approves" },
];

export function AgentBuilder({
  initial,
  name: initialName = "Untitled agent",
}: {
  initial: { nodes: AxionNode[]; edges: Edge[] };
  name?: string;
}) {
  const { theme } = useTheme();
  const [nodes, setNodes, onNodesChange] = useNodesState<AxionNode>(initial.nodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>(initial.edges);
  const [name, setName] = useState(initialName);
  const [model, setModel] = useState(MODELS[0].id);
  const [prompt, setPrompt] = useState("You are the friendly receptionist for a Calgary small business. Answer from the business info, collect name + phone + what they need, and book an appointment when possible. Never make up prices.");
  const [testLog, setTestLog] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);

  const selected = useMemo(() => nodes.find((n) => n.selected), [nodes]);

  const onConnect = useCallback(
    (c: Connection) => setEdges((eds) => addEdge({ ...c, animated: true, style: { stroke: "#00E5D1", strokeWidth: 2 } }, eds)),
    [setEdges],
  );

  const addNode = (p: (typeof PALETTE)[number]) => {
    const id = `${p.kind}-${Date.now()}`;
    setNodes((ns) => [
      ...ns.map((n) => ({ ...n, selected: false })),
      { id, type: "axion", position: { x: 200 + Math.random() * 300, y: 300 + Math.random() * 120 }, data: { ...p }, selected: true },
    ]);
  };

  const updateSelected = (patch: Partial<AxionNodeData>) =>
    setNodes((ns) => ns.map((n) => (n.selected ? { ...n, data: { ...n.data, ...patch } } : n)));

  const testRun = () => {
    const order = nodes.map((n) => n.data.label);
    setTestLog([]);
    order.forEach((label, i) =>
      setTimeout(() => setTestLog((l) => [...l, `✓ ${label}  ${(Math.random() * 900 + 100).toFixed(0)}ms`]), 350 * (i + 1)),
    );
    setTimeout(() => setTestLog((l) => [...l, `Test complete · ${order.length} steps`]), 350 * (order.length + 1));
  };

  return (
    <div className="grid xl:grid-cols-[190px_1fr_280px] gap-4 h-[calc(100vh-12rem)] min-h-[620px]">
      {/* Palette */}
      <aside className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] p-3 overflow-y-auto">
        <div className="px-1 pb-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-slate-500">Add a step</div>
        <ul className="space-y-1.5">
          {PALETTE.map((p) => {
            const Icon = KIND_META[p.kind].icon;
            return (
              <li key={p.label}>
                <button onClick={() => addNode(p)} className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg border border-transparent hover:border-[#00E5D1]/50 hover:bg-[#00E5D1]/5 text-start text-sm cursor-pointer">
                  <Icon className="w-4 h-4 text-[#008A7E] dark:text-[#00E5D1]" />
                  <span className="flex-1">{p.label}</span>
                  <Plus className="w-3.5 h-3.5 text-slate-400" />
                </button>
              </li>
            );
          })}
        </ul>
      </aside>

      {/* Canvas */}
      <div className="relative rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0A0A0E] overflow-hidden min-h-[420px]">
        <div className="absolute z-10 top-3 start-3 end-3 flex items-center gap-2">
          <label className="sr-only" htmlFor="agent-name">Agent name</label>
          <input id="agent-name" value={name} onChange={(e) => setName(e.target.value)} className="flex-1 max-w-xs rounded-lg border border-[#D5E1E3] dark:border-[#22222C] bg-white/90 dark:bg-[#111116]/90 backdrop-blur px-3 py-1.5 text-sm font-semibold outline-none focus:border-[#00E5D1]" />
          <div className="ms-auto flex gap-2">
            <button onClick={testRun} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D5E1E3] dark:border-[#22222C] bg-white/90 dark:bg-[#111116]/90 text-sm cursor-pointer"><Play className="w-3.5 h-3.5" /> Test run</button>
            <button
              onClick={() => {
                setSaved(true);
                setTimeout(() => setSaved(false), 1800);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#00E5D1] text-[#070709] text-sm font-semibold cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" /> {saved ? "Saved" : "Publish"}
            </button>
          </div>
        </div>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          forceColorMode={theme}
          fitView
          fitViewOptions={{ padding: 0.12, maxZoom: 1.1 }}
          defaultEdgeOptions={{ animated: true, style: { stroke: "#00E5D1", strokeWidth: 2 } }}
          proOptions={{ hideAttribution: true }}
        >
          <Background variant={BackgroundVariant.Dots} gap={20} size={1.2} color={theme === "dark" ? "#22222C" : "#CBD8DB"} />
          <Controls showInteractive={false} />
          <MiniMap pannable zoomable nodeColor="#00E5D1" maskColor={theme === "dark" ? "rgba(7,7,9,0.7)" : "rgba(245,248,248,0.7)"} />
        </ReactFlow>
      </div>

      {/* Inspector */}
      <aside className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] p-4 overflow-y-auto space-y-5">
        {selected ? (
          <div className="space-y-3">
            <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-slate-500">Step · {KIND_META[selected.data.kind].label}</div>
            <label className="block text-sm">Label
              <input value={selected.data.label} onChange={(e) => updateSelected({ label: e.target.value })} className="mt-1 w-full rounded-lg border border-[#D5E1E3] dark:border-[#22222C] bg-transparent px-3 py-2 outline-none focus:border-[#00E5D1]" />
            </label>
            <label className="block text-sm">Details
              <input value={selected.data.detail} onChange={(e) => updateSelected({ detail: e.target.value })} className="mt-1 w-full rounded-lg border border-[#D5E1E3] dark:border-[#22222C] bg-transparent px-3 py-2 outline-none focus:border-[#00E5D1]" />
            </label>
            <button onClick={() => setNodes((ns) => ns.filter((n) => !n.selected))} className="text-sm text-red-600 dark:text-red-400 cursor-pointer">Delete step</button>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-slate-500">Agent settings</div>
            <label className="block text-sm">Default model
              <select value={model} onChange={(e) => setModel(e.target.value)} className="mt-1 w-full rounded-lg border border-[#D5E1E3] dark:border-[#22222C] bg-transparent px-3 py-2 outline-none focus:border-[#00E5D1]">
                {MODELS.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
              </select>
            </label>
            <label className="block text-sm">System prompt
              <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={6} className="mt-1 w-full rounded-lg border border-[#D5E1E3] dark:border-[#22222C] bg-transparent px-3 py-2 font-mono text-xs outline-none focus:border-[#00E5D1]" />
            </label>
            <p className="text-xs text-slate-500 dark:text-zinc-400">Select a step on the canvas to edit it. Drag between handles to connect steps.</p>
          </div>
        )}
        <div>
          <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-slate-500 mb-2">Test output</div>
          <div className="rounded-xl bg-[#070709] border border-[#22222C] p-3 font-mono text-[11.5px] leading-relaxed text-[#B8FFF8] min-h-[140px]">
            {testLog.length === 0 ? <span className="text-zinc-500">Press “Test run” to simulate this agent.</span> : testLog.map((l) => <div key={l}>{l}</div>)}
          </div>
        </div>
      </aside>
    </div>
  );
}
