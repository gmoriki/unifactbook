"use client";

import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from "recharts";
import { TOOLTIP_STYLE, GRID_STYLE, AXIS_TICK } from "@/lib/chart-tokens";
import type { AggTrend } from "@/data/trends";

interface Props {
  data: AggTrend[];
  dataKey: keyof AggTrend;
  label: string;
  unit: string;
  color?: string;
  height?: number;
}

export function AggAreaChart({ data, dataKey, label, unit, color = "oklch(0.60 0.20 264)", height = 240 }: Props) {
  const chartData = data.map(d => ({ year: `${d.year}年度`, value: d[dataKey] as number }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={chartData} margin={{ top: 8, right: 16, bottom: 4, left: 8 }}>
        <defs>
          <linearGradient id={`grad-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.15} />
            <stop offset="100%" stopColor={color} stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid {...GRID_STYLE} vertical={false} />
        <XAxis dataKey="year" tick={{ fontSize: 12, fill: "oklch(0.50 0.02 260)" }} />
        <YAxis tick={{ ...AXIS_TICK, fontSize: 11 }} axisLine={false} tickLine={false} width={55} />
        <Tooltip
          contentStyle={TOOLTIP_STYLE}
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          formatter={(value: any) => [`${Number(value).toLocaleString()} ${unit}`, label]}
        />
        <Area
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={2.5}
          fill={`url(#grad-${dataKey})`}
          dot={{ r: 5, fill: color, stroke: "#fff", strokeWidth: 2 }}
          activeDot={{ r: 7 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
