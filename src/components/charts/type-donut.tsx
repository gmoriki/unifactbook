"use client";

import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { TOOLTIP_STYLE, TYPE_PALETTE } from "@/lib/chart-tokens";

const TYPE_COLORS = TYPE_PALETTE;

interface Props {
  data: { name: string; value: number }[];
  total: number;
  unit?: string;
  height?: number;
}

export function TypeDonutChart({ data, total, unit = "億円", height = 240 }: Props) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          innerRadius={50}
          outerRadius={80}
          paddingAngle={4}
          stroke="#fff"
          strokeWidth={3}
        >
          {data.map((d) => (
            <Cell key={d.name} fill={TYPE_COLORS[d.name] ?? "#999"} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={TOOLTIP_STYLE}
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          formatter={(value: any, name: any) => [
            `${Number(value).toLocaleString(undefined, { maximumFractionDigits: 1 })} ${unit}（${((Number(value) / total) * 100).toFixed(1)}%）`,
            name,
          ]}
        />
        <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
        <text x="50%" y="47%" textAnchor="middle" fontSize={20} fontWeight={700} fill="hsl(var(--foreground))">
          {total.toLocaleString(undefined, { maximumFractionDigits: 0 })}
        </text>
        <text x="50%" y="57%" textAnchor="middle" fontSize={11} fill="hsl(var(--muted-foreground))">
          {unit}（合計）
        </text>
      </PieChart>
    </ResponsiveContainer>
  );
}
