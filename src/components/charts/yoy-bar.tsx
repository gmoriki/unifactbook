"use client";

import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell,
} from "recharts";
import { TOOLTIP_STYLE, GRID_STYLE, AXIS_TICK, PRIMARY, NEGATIVE_COLOR } from "@/lib/chart-tokens";

interface YoYItem {
  name: string;
  value: number;
}

interface Props {
  data: YoYItem[];
  height?: number;
}

export function YoYBarChart({ data, height = 240 }: Props) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} layout="vertical" margin={{ top: 4, right: 16, bottom: 4, left: 8 }}>
        <CartesianGrid {...GRID_STYLE} horizontal={false} />
        <XAxis type="number" tick={{ ...AXIS_TICK, fontSize: 11 }} unit="%" />
        <YAxis type="category" dataKey="name" tick={{ ...AXIS_TICK, fontSize: 11 }} width={100} />
        <Tooltip
          contentStyle={TOOLTIP_STYLE}
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          formatter={(value: any) => [`${Number(value) >= 0 ? "+" : ""}${Number(value).toFixed(1)}%`, "前年比"]}
        />
        <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={22}>
          {data.map((d, i) => (
            <Cell key={i} fill={d.value >= 0 ? PRIMARY : NEGATIVE_COLOR} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
