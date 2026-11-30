"use client";

import React, { useRef, useState } from "react";
import { Box, Layers, Grid3X3, MoveHorizontal } from "lucide-react";

type PlaygroundMode = "3d" | "parallax" | "wireframe";

export const PlaygroundStrip: React.FC = () => {
  const [mode, setMode] = useState<PlaygroundMode>("3d");
  const [parallaxVal, setParallaxVal] = useState(50);
  const [tilt, setTilt] = useState({ rx: -6, ry: 12 });
  const stageRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -py * 22,
      ry: px * 26,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: -6, ry: 12 });
  };

  const shift = (parallaxVal - 50) * 0.9;
  const isWire = mode === "wireframe";
  const is3D = mode === "3d";
  const isParallax = mode === "parallax";

  return (
    <section
      id="motion-playground"
      className="relative py-20 px-6 lg:px-10 max-w-[1280px] mx-auto"
    >
      <div className="rounded-3xl border border-[#D5E1E3] dark:border-[#22222C] bg-white/85 dark:bg-[#111116]/75 backdrop-blur-xl shadow-[0_14px_40px_rgba(11,18,21,0.05)] dark:shadow-none overflow-hidden">
        {/* Top Interactive Control Strip */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 px-6 sm:px-8 py-6 border-b border-[#D5E1E3] dark:border-[#22222C]">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#008A7E] dark:text-[#00E5D1] uppercase">
              Interactive Craft Sandbox
            </p>
            <h3 className="mt-1.5 font-heading text-2xl sm:text-3xl font-semibold text-[#0B1215] dark:text-white">
              Feel Our 3D &amp; Motion Engineering Live
            </h3>
          </div>

          {/* Mode Toggle Segmented Bar */}
          <div
            role="tablist"
            aria-label="Interactive rendering modes"
            className="inline-flex items-center gap-1 p-1 rounded-full bg-[#EDF3F4] dark:bg-[#070709] border border-[#D5E1E3] dark:border-[#22222C] self-start md:self-auto"
          >
            {(
              [
                { id: "3d", label: "3D Depth Mode", Icon: Box },
                { id: "parallax", label: "Parallax Scroll", Icon: Layers },
                { id: "wireframe", label: "Wireframe View", Icon: Grid3X3 },
              ] as const
            ).map(({ id, label, Icon }) => {
              const active = mode === id;
              return (
                <button
                  key={id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setMode(id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 ${
                    active
                      ? "bg-[#00E5D1] text-[#070709] font-semibold shadow-[0_0_20px_rgba(0,229,209,0.35)]"
                      : "text-slate-600 dark:text-zinc-400 hover:text-[#0B1215] dark:hover:text-white"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Spatial Preview Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Interactive 3D Stage */}
          <div
            ref={stageRef}
            onMouseMove={handlePointerMove}
            onMouseLeave={handlePointerLeave}
            className="lg:col-span-8 relative min-h-[340px] sm:min-h-[380px] flex items-center justify-center p-8 overflow-hidden bg-[#EEF4F5] dark:bg-[#070709] bg-architectural-grid"
          >
            {/* Ambient radial glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 amber-glow-radial opacity-80"
            />

            {/* 3D Perspective Container */}
            <div
              style={{ perspective: "1100px" }}
              className="relative w-full max-w-[520px] h-[250px] flex items-center justify-center"
            >
              <div
                style={{
                  transformStyle: "preserve-3d",
                  transform: is3D
                    ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
                    : isWire
                      ? `rotateX(${tilt.rx * 0.7 - 12}deg) rotateY(${tilt.ry * 0.8 + 18}deg)`
                      : `rotateX(4deg) rotateY(${shift * 0.12}deg)`,
                }}
                className="relative w-full h-full transition-transform duration-200 ease-out"
              >
                {/* Layer 1: Base Spatial Grid Plane */}
                <div
                  style={{
                    transform: is3D
                      ? "translateZ(-42px)"
                      : isParallax
                        ? `translate3d(${shift * -0.45}px, 0, -28px)`
                        : "translateZ(-36px)",
                  }}
                  className={`absolute inset-0 rounded-2xl border transition-all duration-300 ${
                    isWire
                      ? "border-[#008A7E]/65 dark:border-[#00E5D1]/60 bg-transparent border-dashed"
                      : "border-[#D1DFE1] dark:border-[#22222C] bg-white/95 dark:bg-[#111116]/90 shadow-xl dark:shadow-2xl"
                  }`}
                >
                  <div className="p-5 flex items-center justify-between font-mono text-[11px] text-slate-500 dark:text-zinc-500">
                    <span>LAYER 01 · BASE ARCHITECTURE</span>
                    <span className="text-[#008A7E] dark:text-[#00E5D1]">60 FPS GPU</span>
                  </div>
                  {isWire && (
                    <svg className="w-full h-40 opacity-65" viewBox="0 0 400 140" fill="none">
                      <path
                        d="M20 120 L100 30 L200 95 L310 20 L380 110"
                        stroke="#00B8A8"
                        strokeWidth="1.4"
                      />
                      <path
                        d="M20 70 H380 M20 100 H380 M100 15 V130 M200 15 V130 M310 15 V130"
                        stroke="#00B8A8"
                        strokeOpacity="0.35"
                        strokeDasharray="4 4"
                      />
                    </svg>
                  )}
                </div>

                {/* Layer 2: Mid Architectural Flagship Card */}
                <div
                  style={{
                    transform: is3D
                      ? "translateZ(26px)"
                      : isParallax
                        ? `translate3d(${shift * 0.35}px, ${shift * -0.15}px, 24px)`
                        : "translateZ(28px)",
                  }}
                  className={`absolute inset-x-7 top-10 bottom-7 rounded-xl border p-5 flex flex-col justify-between transition-all duration-300 ${
                    isWire
                      ? "border-[#008A7E] dark:border-[#00E5D1] bg-[#00E5D1]/10 dark:bg-[#00E5D1]/5"
                      : "border-[#008A7E]/35 dark:border-[#00E5D1]/35 bg-white dark:bg-[#14141B]/95 shadow-[0_20px_50px_rgba(11,18,21,0.12)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-[#008A7E] dark:text-[#00E5D1]">
                      {isWire ? "MESH TOPOLOGY · 1,420 TRIS" : "SPATIAL UI ENGINE"}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500 dark:text-zinc-400 tabular-nums">
                      Z: {is3D ? "+26px" : isParallax ? `${Math.round(shift)}px` : "WIRE"}
                    </span>
                  </div>
                  <div>
                    <div className="font-heading text-xl sm:text-2xl text-[#0B1215] dark:text-white font-semibold">
                      Kinetic Depth Composition
                    </div>
                    <p className="mt-1 text-xs text-slate-600 dark:text-zinc-400 max-w-sm">
                      Compositor-only transforms keep multi-layer depth smooth on every viewport.
                    </p>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#DCE6E8] dark:bg-[#22222C] overflow-hidden">
                    <div
                      className="h-full bg-[#00E5D1] transition-all duration-300"
                      style={{
                        width: isParallax ? `${Math.max(18, parallaxVal)}%` : isWire ? "88%" : "74%",
                      }}
                    />
                  </div>
                </div>

                {/* Layer 3: Foreground Floating Telemetry Shard */}
                <div
                  style={{
                    transform: is3D
                      ? "translateZ(68px)"
                      : isParallax
                        ? `translate3d(${shift * 0.95}px, ${shift * 0.25}px, 60px)`
                        : "translateZ(64px)",
                  }}
                  className={`absolute -right-2 sm:right-2 -bottom-2 w-48 rounded-xl border p-3.5 transition-all duration-300 ${
                    isWire
                      ? "border-[#008A7E] dark:border-[#00E5D1] bg-white/95 dark:bg-[#070709]/95 border-dashed"
                      : "border-[#008A7E]/50 dark:border-[#00E5D1]/55 bg-white dark:bg-[#171720] shadow-[0_14px_34px_rgba(0,145,132,0.16)] dark:shadow-[0_14px_40px_rgba(0,229,209,0.18)]"
                  }`}
                >
                  <div className="font-mono text-[10px] text-slate-500 dark:text-zinc-400 uppercase tracking-wider">
                    Conversion Telemetry
                  </div>
                  <div className="mt-1 flex items-baseline justify-between">
                    <span className="font-mono text-lg font-semibold text-[#008A7E] dark:text-[#00E5D1] tabular-nums">
                      +3.4x
                    </span>
                    <span className="font-mono text-[11px] text-slate-700 dark:text-zinc-300 tabular-nums">
                      99 Lighthouse
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Explanation & Live Parallax Scrubbing Control */}
          <div className="lg:col-span-4 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-[#D5E1E3] dark:border-[#22222C] flex flex-col justify-between gap-6">
            <div>
              <div className="font-mono text-xs text-[#008A7E] dark:text-[#00E5D1] uppercase tracking-wider">
                {is3D && "Cursor-Reactive Perspective"}
                {isParallax && "Multi-Layer Scroll Depth"}
                {isWire && "Procedural Geometry Inspection"}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                {is3D &&
                  "Move your pointer across the viewport to feel true Z-axis separation across three independent GPU layers without layout thrashing."}
                {isParallax &&
                  "Scrub the virtual scroll axis below to preview how foreground telemetry, mid-ground UI, and architectural depth shift at distinct parallax ratios."}
                {isWire &&
                  "Inspect the clean structural skeleton behind every Axion build—lightweight procedural primitives engineered for sub-second first paint."}
              </p>
            </div>

            {isParallax ? (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs font-mono text-slate-600 dark:text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MoveHorizontal className="w-3.5 h-3.5 text-[#008A7E] dark:text-[#00E5D1]" />
                    Scroll Depth Scrubber
                  </span>
                  <span className="text-[#0B1215] dark:text-white tabular-nums">{parallaxVal}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={parallaxVal}
                  onChange={(e) => setParallaxVal(Number(e.target.value))}
                  aria-label="Adjust parallax scroll preview position"
                  className="w-full accent-[#00E5D1] cursor-pointer"
                />
              </div>
            ) : (
              <div className="pt-4 border-t border-[#D5E1E3] dark:border-[#22222C] grid grid-cols-2 gap-4 font-mono">
                <div>
                  <div className="text-[11px] text-slate-500 dark:text-zinc-500">Frame Budget</div>
                  <div className="mt-0.5 text-sm text-[#0B1215] dark:text-white tabular-nums">
                    16.6 ms / 60FPS
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-500 dark:text-zinc-500">Acceleration</div>
                  <div className="mt-0.5 text-sm text-[#0B1215] dark:text-white">GPU Compositor</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
