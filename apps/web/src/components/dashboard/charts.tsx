"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useTheme } from "@/components/theme/ThemeProvider";

/**
 * Single-series charts only (one hue = teal), so no categorical palette or
 * legend is needed — the panel title names the series. Two measures with
 * different scales are always two charts, never a dual axis.
 */
function useChartTokens() {
  const { theme } = useTheme();
  const dark = theme === "dark";
  return {
    stroke: dark ? "#00E5D1" : "#008A7E",
    fill: dark ? "#00E5D1" : "#00A898",
    grid: dark ? "#1C1C24" : "#E3ECEE",
    axis: dark ? "#71717A" : "#64748B",
    tooltipBg: dark ? "#111116" : "#FFFFFF",
    tooltipBorder: dark ? "#22222C" : "#D5E1E3",
    text: dark ? "#F4F4F6" : "#0B1215",
  };
}

function ChartTooltip({ unit }: { unit: string }) {
  const t = useChartTokens();
  return (
    <Tooltip
      cursor={{ stroke: t.axis, strokeDasharray: "3 3", fill: "transparent" }}
      contentStyle={{ background: t.tooltipBg, border: `1px solid ${t.tooltipBorder}`, borderRadius: 12, fontSize: 12, color: t.text }}
      labelStyle={{ color: t.axis, marginBottom: 4 }}
      formatter={(v) => [`${Number(v).toLocaleString("en-CA")} ${unit}`, ""]}
      separator=""
    />
  );
}

export function TrendArea({
  data,
  x,
  y,
  unit,
  height = 260,
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any[];
  x: string;
  y: string;
  unit: string;
  height?: number;
}) {
  const t = useChartTokens();
  const id = `grad-${y}`;
  return (
    <div style={{ height }} role="img" aria-label={`${y} over time`}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={t.fill} stopOpacity={0.28} />
              <stop offset="100%" stopColor={t.fill} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke={t.grid} vertical={false} />
          <XAxis dataKey={x} tick={{ fill: t.axis, fontSize: 11 }} tickLine={false} axisLine={false} interval="preserveStartEnd" minTickGap={24} />
          <YAxis tick={{ fill: t.axis, fontSize: 11 }} tickLine={false} axisLine={false} width={48} />
          <ChartTooltip unit={unit} />
          <Area type="monotone" dataKey={y} stroke={t.stroke} strokeWidth={2} fill={`url(#${id})`} activeDot={{ r: 5, strokeWidth: 2, stroke: t.tooltipBg }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SimpleBars({
  data,
  x,
  y,
  unit,
  height = 260,
  horizontal = false,
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any[];
  x: string;
  y: string;
  unit: string;
  height?: number;
  horizontal?: boolean;
}) {
  const t = useChartTokens();
  return (
    <div style={{ height }} role="img" aria-label={`${y} by ${x}`}>
      <ResponsiveContainer width="100%" height="100%">
        {horizontal ? (
          <BarChart data={data} layout="vertical" margin={{ top: 4, right: 16, left: 8, bottom: 0 }} barCategoryGap={10}>
            <CartesianGrid stroke={t.grid} horizontal={false} />
            <XAxis type="number" tick={{ fill: t.axis, fontSize: 11 }} tickLine={false} axisLine={false} />
            <YAxis type="category" dataKey={x} tick={{ fill: t.axis, fontSize: 12 }} tickLine={false} axisLine={false} width={104} />
            <ChartTooltip unit={unit} />
            <Bar dataKey={y} fill={t.fill} radius={[0, 4, 4, 0]} maxBarSize={22} />
          </BarChart>
        ) : (
          <BarChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }} barCategoryGap={3}>
            <CartesianGrid stroke={t.grid} vertical={false} />
            <XAxis dataKey={x} tick={{ fill: t.axis, fontSize: 11 }} tickLine={false} axisLine={false} interval="preserveStartEnd" minTickGap={24} />
            <YAxis tick={{ fill: t.axis, fontSize: 11 }} tickLine={false} axisLine={false} width={40} />
            <ChartTooltip unit={unit} />
            <Bar dataKey={y} fill={t.fill} radius={[4, 4, 0, 0]} />
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
