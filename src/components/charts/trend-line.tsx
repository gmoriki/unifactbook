"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { TOOLTIP_STYLE, GRID_STYLE, AXIS_TICK } from "@/lib/chart-tokens";
import { TRENDS, type TrendPoint } from "@/data/trends";
import { CHART_COLORS } from "@/data/universities";

interface Props {
  universityNames: string[];
  metricKey: keyof TrendPoint;
  metricLabel?: string;
  unit: string;
  height?: number;
}

export function TrendLineChart({
  universityNames,
  metricKey,
  unit,
  height = 300,
}: Props) {
  // Build chart data: [{year: 2023, "東京大学": 4800, "京都大学": 3000}, ...]
  const years = [2023, 2024, 2025, 2026];
  const data = years.map((year) => {
    const point: Record<string, number> = { year };
    universityNames.forEach((name) => {
      const trend = TRENDS[name];
      if (trend) {
        const tp = trend.find((t) => t.year === year);
        if (tp) point[name] = tp[metricKey] as number;
      }
    });
    return point;
  });

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 8, right: 16, bottom: 4, left: 8 }}>
        <CartesianGrid {...GRID_STYLE} />
        <XAxis
          dataKey="year"
          tick={{ fontSize: 12, fill: "oklch(0.50 0.02 260)" }}
          axisLine={{ stroke: "oklch(0.90 0.005 260)" }}
        />
        <YAxis
          tick={{ ...AXIS_TICK, fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          width={50}
        />
        <Tooltip
          contentStyle={TOOLTIP_STYLE}
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          formatter={(value: any, name: any) => [
            `${Number(value).toLocaleString()} ${unit}`,
            name,
          ]}
        />
        {universityNames.map((name, i) => (
          <Line
            key={name}
            type="monotone"
            dataKey={name}
            stroke={CHART_COLORS[i % CHART_COLORS.length]}
            strokeWidth={2.5}
            dot={{ r: 4, strokeWidth: 2, fill: "#fff" }}
            activeDot={{ r: 6 }}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}
