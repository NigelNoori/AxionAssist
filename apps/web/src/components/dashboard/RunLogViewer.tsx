"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

type Log = { t: string; level: string; step: string; msg: string };

const LEVEL: Record<string, string> = {
  info: "text-[#B8FFF8]",
  debug: "text-zinc-500",
  warn: "text-amber-300",
  error: "text-red-400",
};

/**
 * Live run logs. In demo mode it replays sample logs; otherwise it
 * subscribes to the Server-Sent Events stream from the agents service.
 */
export function RunLogViewer({ runId, demoLogs, demo }: { runId: string; demoLogs: Log[]; demo: boolean }) {
  const [logs, setLogs] = useState<Log[]>([]);
  const [live, setLive] = useState(true);
  const [key, setKey] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLogs([]);
    if (demo) {
      const timers = demoLogs.map((l, i) => setTimeout(() => setLogs((prev) => [...prev, l]), 450 * (i + 1)));
      return () => timers.forEach(clearTimeout);
    }
    const es = new EventSource(`/api/runs/${runId}/stream`);
    es.onmessage = (e) => setLogs((prev) => [...prev, JSON.parse(e.data) as Log]);
    es.addEventListener("done", () => es.close());
    es.onerror = () => es.close();
    return () => es.close();
  }, [runId, demo, demoLogs, key]);

  useEffect(() => {
    if (live) boxRef.current?.scrollTo({ top: boxRef.current.scrollHeight });
  }, [logs, live]);

  const done = logs.length > 0 && logs[logs.length - 1].step === "done";

  return (
    <div className="rounded-2xl border border-[#22222C] bg-[#070709] overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#22222C] text-xs font-mono text-zinc-400">
        <span className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${done ? "bg-zinc-500" : "bg-[#00E5D1] animate-pulse"}`} />
          {runId} · {done ? "finished" : "streaming"}
        </span>
        <span className="flex items-center gap-3">
          <button onClick={() => setLive((v) => !v)} className="inline-flex items-center gap-1 hover:text-[#00E5D1] cursor-pointer">
            {live ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />} {live ? "Auto-scroll" : "Paused"}
          </button>
          <button onClick={() => setKey((k) => k + 1)} className="inline-flex items-center gap-1 hover:text-[#00E5D1] cursor-pointer"><RotateCcw className="w-3 h-3" /> Replay</button>
        </span>
      </div>
      <div ref={boxRef} role="log" aria-live="polite" className="h-80 overflow-y-auto p-4 font-mono text-[12.5px] leading-[1.8]">
        {logs.map((l, i) => (
          <div key={i} className="flex gap-3">
            <span className="text-zinc-600 shrink-0">{l.t}</span>
            <span className="text-[#00E5D1]/70 w-16 shrink-0">{l.step}</span>
            <span className={LEVEL[l.level] ?? LEVEL.info}>{l.msg}</span>
          </div>
        ))}
        {!done && <span className="inline-block w-2 h-4 bg-[#00E5D1] animate-pulse align-middle" />}
      </div>
    </div>
  );
}
