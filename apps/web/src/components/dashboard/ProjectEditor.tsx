"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { FileCode2, GitPullRequest, Monitor, Rocket, Smartphone, Sparkles, Tablet } from "lucide-react";
import { useTheme } from "@/components/theme/ThemeProvider";

const Monaco = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => <div className="h-full grid place-items-center text-sm text-zinc-500">Loading editor…</div>,
});

const LANG: Record<string, string> = { tsx: "typescript", ts: "typescript", css: "css", json: "json", md: "markdown" };

/** Code editor + live preview frame for a generated website project. */
export function ProjectEditor({ files: initial, name }: { files: Record<string, string>; name: string }) {
  const { theme } = useTheme();
  const [files, setFiles] = useState(initial);
  const [active, setActive] = useState(Object.keys(initial)[0]);
  const [device, setDevice] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [prompt, setPrompt] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  const width = device === "desktop" ? "100%" : device === "tablet" ? "768px" : "390px";

  // Demo preview. In production the preview iframe points at the sandbox
  // container's URL (see apps/agents sandbox) instead of inline HTML.
  const previewHtml = `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1">
<style>body{margin:0;background:#000;color:#fff;font-family:system-ui,sans-serif}section{min-height:100vh;display:grid;place-items:center;text-align:center;padding:24px}
p.k{font-size:12px;letter-spacing:.3em;color:#5CFFF0}h1{font-size:clamp(32px,6vw,56px);margin:16px 0 0;letter-spacing:-.02em}p.s{color:#a1a1aa}
a{display:inline-block;margin-top:28px;padding:12px 24px;border-radius:999px;background:#00E5D1;color:#000;font-weight:600;text-decoration:none}</style></head>
<body><section><div><p class="k">${name.toUpperCase()}</p><h1>Architecture you can walk through</h1>
<p class="s">Explore every project in real-time 3D.</p><a href="#">Book a tour</a></div></section></body></html>`;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex-1 min-w-[260px] flex items-center gap-2 rounded-xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] px-3 py-2">
          <Sparkles className="w-4 h-4 text-[#008A7E] dark:text-[#00E5D1]" />
          <label htmlFor="edit-prompt" className="sr-only">Edit with AI</label>
          <input
            id="edit-prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Edit with AI — e.g. “add a pricing section with 3 tiers”"
            className="flex-1 bg-transparent outline-none text-sm"
          />
          <button
            onClick={() => {
              if (!prompt) return;
              setStatus("Agent is editing files…");
              setTimeout(() => setStatus("Updated components/hero.tsx and app/page.tsx — review the diff, then push."), 1600);
              setPrompt("");
            }}
            className="px-3 py-1 rounded-lg bg-[#00E5D1] text-[#070709] text-xs font-semibold cursor-pointer"
          >
            Apply
          </button>
        </div>
        <button onClick={() => setStatus("Opened PR #129 on GitHub.")} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#D5E1E3] dark:border-[#22222C] text-sm cursor-pointer">
          <GitPullRequest className="w-4 h-4" /> Push to GitHub
        </button>
        <button onClick={() => setStatus("Deploy queued — preview URL ready in ~40s.")} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0B1215] dark:bg-white text-white dark:text-[#0B1215] text-sm font-semibold cursor-pointer">
          <Rocket className="w-4 h-4" /> Deploy
        </button>
      </div>
      {status && <div role="status" className="rounded-xl border border-[#00E5D1]/40 bg-[#00E5D1]/10 px-4 py-2.5 text-sm">{status}</div>}

      <div className="grid xl:grid-cols-2 gap-4 h-[calc(100vh-17rem)] min-h-[520px]">
        <div className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] overflow-hidden flex">
          <ul className="w-48 shrink-0 border-r border-[#D5E1E3] dark:border-[#22222C] p-2 text-xs font-mono space-y-0.5 overflow-y-auto">
            {Object.keys(files).map((f) => (
              <li key={f}>
                <button
                  onClick={() => setActive(f)}
                  className={`w-full flex items-center gap-1.5 text-left px-2 py-1.5 rounded-md truncate cursor-pointer ${
                    active === f ? "bg-[#00E5D1]/12 text-[#007A70] dark:text-[#5CFFF0]" : "hover:bg-slate-100 dark:hover:bg-[#16161D]"
                  }`}
                >
                  <FileCode2 className="w-3.5 h-3.5 shrink-0" /> {f}
                </button>
              </li>
            ))}
          </ul>
          <div className="flex-1 min-w-0">
            <Monaco
              path={active}
              language={LANG[active.split(".").pop() ?? ""] ?? "typescript"}
              value={files[active]}
              theme={theme === "dark" ? "vs-dark" : "light"}
              onChange={(v) => setFiles((f) => ({ ...f, [active]: v ?? "" }))}
              options={{ fontFamily: "JetBrains Mono, monospace", fontSize: 13, minimap: { enabled: false }, scrollBeyondLastLine: false, padding: { top: 12 } }}
            />
          </div>
        </div>
        <div className="rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] overflow-hidden flex flex-col">
          <div className="flex items-center justify-between px-3 py-2 border-b border-[#D5E1E3] dark:border-[#22222C]">
            <span className="font-mono text-xs text-slate-500">Preview (sandboxed)</span>
            <div role="radiogroup" aria-label="Preview size" className="flex gap-1">
              {(
                [
                  ["desktop", Monitor],
                  ["tablet", Tablet],
                  ["mobile", Smartphone],
                ] as const
              ).map(([d, Icon]) => (
                <button
                  key={d}
                  role="radio"
                  aria-checked={device === d}
                  aria-label={d}
                  onClick={() => setDevice(d)}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer ${device === d ? "bg-[#00E5D1]/15 text-[#008A7E] dark:text-[#00E5D1]" : "text-slate-500"}`}
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>
          <div className="flex-1 bg-[#E9EEF0] dark:bg-[#050507] flex justify-center p-3">
            <iframe
              title="Site preview"
              sandbox="allow-scripts"
              srcDoc={previewHtml}
              style={{ width }}
              className="h-full rounded-lg border border-[#D5E1E3] dark:border-[#22222C] bg-black transition-[width] duration-300"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
