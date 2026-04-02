"use client";

import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell,
} from "recharts";
import { TOOLTIP_STYLE, GRID_STYLE, AXIS_TICK } from "@/lib/chart-tokens";
import { CHART_COLORS } from "@/data/universities";

interface AreaItem {
  name: string;
  value: number;
}

interface Props {
  data: AreaItem[];
  unit?: string;
  label?: string;
  height?: number;
}

export function AreaHBarChart({ data, unit = "億円", label = "受入額", height = 320 }: Props) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} layout="vertical" margin={{ top: 4, right: 16, bottom: 4, left: 8 }}>
        <CartesianGrid {...GRID_STYLE} horizontal={false} />
        <XAxis type="number" tick={{ ...AXIS_TICK, fontSize: 11 }} />
        <YAxis type="category" dataKey="name" tick={{ ...AXIS_TICK, fontSize: 11 }} width={80} />
        <Tooltip
          contentStyle={TOOLTIP_STYLE}
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          formatter={(value: any) => [`${Number(value).toLocaleString(undefined, { maximumFractionDigits: 1 })} ${unit}`, label]}
        />
        <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={20}>
          {data.map((_, i) => (
            <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
