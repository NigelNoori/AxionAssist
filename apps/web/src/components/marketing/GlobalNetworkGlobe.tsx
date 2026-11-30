"use client";

import React, { useEffect, useRef, useState } from "react";

interface HubCity {
  name: string;
  region: string;
  lat: number;
  lon: number;
}

const HUBS: HubCity[] = [
  { name: "San Francisco", region: "Americas", lat: 37.77, lon: -122.41 },
  { name: "New York", region: "Americas", lat: 40.71, lon: -74.0 },
  { name: "London", region: "Europe", lat: 51.5, lon: -0.12 },
  { name: "Zurich", region: "Europe", lat: 47.37, lon: 8.54 },
  { name: "Dubai", region: "MENA", lat: 25.2, lon: 55.27 },
  { name: "Singapore", region: "APAC", lat: 1.35, lon: 103.82 },
  { name: "Tokyo", region: "APAC", lat: 35.68, lon: 139.65 },
  { name: "Sydney", region: "APAC", lat: -33.86, lon: 151.2 },
];

const ARCS: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [5, 7],
  [0, 6],
  [1, 4],
];

function latLonToXYZ(latDeg: number, lonDeg: number, r: number): [number, number, number] {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  return [
    r * Math.cos(lat) * Math.sin(lon),
    r * Math.sin(lat),
    r * Math.cos(lat) * Math.cos(lon),
  ];
}

export const GlobalNetworkGlobe: React.FC<{ theme?: "dark" | "light" }> = ({ theme = "dark" }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef<"dark" | "light">(theme);
  const [activeHub, setActiveHub] = useState<string>("San Francisco · London · Dubai · Tokyo");

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const DOT_COUNT = 520;
    const sphereDots: [number, number, number][] = [];
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    for (let i = 0; i < DOT_COUNT; i++) {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / DOT_COUNT);
      sphereDots.push([
        Math.sin(phi) * Math.cos(theta),
        Math.cos(phi),
        Math.sin(phi) * Math.sin(theta),
      ]);
    }

    let rotY = 0.4;
    const targetVelY = 0.0045;
    let isDragging = false;
    let lastX = 0;
    let animId = 0;
    let t = 0;

    const handleDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
    };
    const handleMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      rotY += dx * 0.007;
      lastX = e.clientX;
    };
    const handleUp = () => {
      isDragging = false;
    };

    canvas.addEventListener("pointerdown", handleDown);
    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth || 440;
      const height = canvas.clientHeight || 360;
      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }

      const isLight = themeRef.current === "light";

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      t += 0.016;
      if (!isDragging) rotY += targetVelY;

      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.41;
      const tiltX = 0.24;

      const project = (x: number, y: number, z: number) => {
        const rx = x * Math.cos(rotY) + z * Math.sin(rotY);
        const rz = -x * Math.sin(rotY) + z * Math.cos(rotY);
        const ry2 = y * Math.cos(tiltX) - rz * Math.sin(tiltX);
        const rz2 = y * Math.sin(tiltX) + rz * Math.cos(tiltX);
        const perspective = 3.2 / (3.2 - rz2 * 0.45);
        return {
          sx: cx + rx * radius * perspective,
          sy: cy - ry2 * radius * perspective,
          z: rz2,
        };
      };

      // Outer subtle atmospheric rim circle
      const rimGrad = ctx.createRadialGradient(cx, cy, radius * 0.68, cx, cy, radius * 1.15);
      rimGrad.addColorStop(0, isLight ? "rgba(0, 145, 132, 0.05)" : "rgba(0, 229, 209, 0.04)");
      rimGrad.addColorStop(0.75, isLight ? "rgba(0, 145, 132, 0.1)" : "rgba(0, 229, 209, 0.08)");
      rimGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = rimGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.15, 0, Math.PI * 2);
      ctx.fill();

      // Draw globe lattice dots
      for (let i = 0; i < sphereDots.length; i++) {
        const [x, y, z] = sphereDots[i];
        const p = project(x, y, z);
        const depthAlpha = Math.max(0.08, (p.z + 1.1) / 2.1);
        const size = p.z > 0 ? 1.55 : 1.0;
        ctx.fillStyle = isLight
          ? `rgba(22, 46, 54, ${depthAlpha * 0.36})`
          : `rgba(180, 185, 205, ${depthAlpha * 0.45})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw glowing geodesic arcs between hubs
      const hubPositions = HUBS.map((h) => {
        const [x, y, z] = latLonToXYZ(h.lat, h.lon, 1);
        return { hub: h, xyz: [x, y, z] as [number, number, number], proj: project(x, y, z) };
      });

      ARCS.forEach(([aIdx, bIdx], arcIndex) => {
        const a = hubPositions[aIdx];
        const b = hubPositions[bIdx];
        if (a.proj.z < -0.35 && b.proj.z < -0.35) return;

        const mx = (a.xyz[0] + b.xyz[0]) * 0.66;
        const my = (a.xyz[1] + b.xyz[1]) * 0.66;
        const mz = (a.xyz[2] + b.xyz[2]) * 0.66;
        const mp = project(mx, my, mz);

        const visibility = Math.max(0.18, Math.min(0.85, (a.proj.z + b.proj.z + 1.4) * 0.35));
        ctx.strokeStyle = isLight
          ? `rgba(0, 145, 132, ${visibility * 0.65})`
          : `rgba(0, 229, 209, ${visibility * 0.55})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(a.proj.sx, a.proj.sy);
        ctx.quadraticCurveTo(mp.sx, mp.sy, b.proj.sx, b.proj.sy);
        ctx.stroke();

        // Moving luminous packet along curve
        const prog = (t * 0.42 + arcIndex * 0.23) % 1;
        const inv = 1 - prog;
        const px = inv * inv * a.proj.sx + 2 * inv * prog * mp.sx + prog * prog * b.proj.sx;
        const py = inv * inv * a.proj.sy + 2 * inv * prog * mp.sy + prog * prog * b.proj.sy;
        ctx.fillStyle = isLight ? "#008A7E" : "#45FFF0";
        ctx.beginPath();
        ctx.arc(px, py, 2.3, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw glowing turquoise hub nodes
      hubPositions.forEach(({ hub, proj }) => {
        if (proj.z < -0.25) return;
        const alpha = Math.max(0.3, Math.min(1, (proj.z + 0.5) * 0.8));

        ctx.fillStyle = isLight
          ? `rgba(0, 168, 155, ${alpha * 0.24})`
          : `rgba(0, 229, 209, ${alpha * 0.26})`;
        ctx.beginPath();
        ctx.arc(proj.sx, proj.sy, 8.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = isLight
          ? `rgba(0, 138, 126, ${alpha})`
          : `rgba(0, 229, 209, ${alpha})`;
        ctx.beginPath();
        ctx.arc(proj.sx, proj.sy, 3.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(230, 255, 252, ${alpha})`;
        ctx.beginPath();
        ctx.arc(proj.sx, proj.sy, 1.3, 0, Math.PI * 2);
        ctx.fill();

        if (proj.z > 0.25) {
          ctx.font = '500 10px "JetBrains Mono", monospace';
          ctx.fillStyle = isLight
            ? `rgba(11, 18, 21, ${alpha * 0.9})`
            : `rgba(244, 244, 246, ${alpha * 0.85})`;
          ctx.fillText(hub.name, proj.sx + 8, proj.sy + 3);
        }
      });

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
    };
  }, []);

  return (
    <div className="relative rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white/90 dark:bg-[#0B0B10] shadow-[0_10px_32px_rgba(11,18,21,0.04)] dark:shadow-none overflow-hidden p-4 transition-colors">
      <div className="flex items-center justify-between px-2 pb-2 font-mono text-[11px] text-slate-500 dark:text-zinc-400">
        <span>GLOBAL DELIVERY NETWORK</span>
        <span className="text-[#008A7E] dark:text-[#00E5D1]">DRAG TO ROTATE</span>
      </div>
      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D dotted world network showing Axion Assist global client delivery hubs"
        className="w-full h-[300px] sm:h-[340px] cursor-grab active:cursor-grabbing"
      />
      <div className="mt-2 pt-3 border-t border-[#D5E1E3] dark:border-[#22222C] flex flex-wrap items-center justify-between gap-2 px-2">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-slate-600 dark:text-zinc-400">
          {HUBS.slice(0, 6).map((hub) => (
            <button
              key={hub.name}
              type="button"
              onClick={() => setActiveHub(`${hub.name} Hub · ${hub.region} Async Pod`)}
              className="hover:text-[#008A7E] dark:hover:text-[#00E5D1] transition-colors cursor-pointer whitespace-nowrap"
            >
              {hub.name}
            </button>
          ))}
        </div>
        <span className="font-mono text-[11px] text-slate-500 dark:text-zinc-500">{activeHub}</span>
      </div>
    </div>
  );
};
