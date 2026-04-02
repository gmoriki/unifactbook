"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Cell,
} from "recharts";
import { TOOLTIP_STYLE, GRID_STYLE, AXIS_TICK, PRIMARY, NEGATIVE_COLOR } from "@/lib/chart-tokens";
import type { University } from "@/data/universities";
import { FIELDS } from "@/data/fields";
import { deviation } from "@/lib/stats";

interface Props {
  university: University;
  peerGroup: University[];
  height?: number;
}

export function DeviationBar({ university, peerGroup, height = 320 }: Props) {
  // Build chart data
  const data = FIELDS.map((field) => {
    const vals = peerGroup.map((u) => u[field.key] as number);
    const dev = deviation(vals, university[field.key] as number);
    return {
      name: field.label,
      deviation: Math.round(dev * 10) / 10,
      color: dev >= 50 ? PRIMARY : NEGATIVE_COLOR,
    };
  });

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 8, right: 60, bottom: 4, left: 140 }}
      >
        <CartesianGrid
          {...GRID_STYLE}
          vertical={false}
        />
        <XAxis
          type="number"
          domain={[30, 70]}
          tick={{ ...AXIS_TICK, fontSize: 11 }}
          axisLine={{ stroke: "oklch(0.90 0.005 260)" }}
        />
        <YAxis
          type="category"
          dataKey="name"
          width={135}
          tick={{ fontSize: 11, fill: "oklch(0.45 0.02 260)" }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          contentStyle={TOOLTIP_STYLE}
          formatter={(value) => `偏差値 ${value}`}
        />
        <ReferenceLine
          x={50}
          stroke="oklch(0.50 0.02 260)"
          strokeDasharray="5 5"
          label={{
            value: "基準 (50)",
            position: "top",
            fill: "oklch(0.50 0.02 260)",
            fontSize: 11,
          }}
        />
        <Bar
          dataKey="deviation"
          radius={[0, 4, 4, 0]}
          label={{
            position: "right",
            fill: "oklch(0.45 0.02 260)",
            fontSize: 11,
            formatter: (v) => `${v}`,
          }}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
