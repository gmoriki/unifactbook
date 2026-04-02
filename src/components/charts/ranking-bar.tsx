"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { TOOLTIP_STYLE, GRID_STYLE, AXIS_TICK, PRIMARY } from "@/lib/chart-tokens";
import { fmt } from "@/data/fields";

interface Props {
  data: { area: string; avg: number; count: number }[];
  unit: string;
}

export function AreaBarChart({ data, unit }: Props) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} layout="vertical" margin={{ left: 10, right: 10 }}>
        <CartesianGrid {...GRID_STYLE} />
        <XAxis type="number" tick={{ ...AXIS_TICK, fontSize: 11 }} />
        <YAxis dataKey="area" type="category" tick={{ ...AXIS_TICK, fontSize: 11 }} width={70} />
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        <Tooltip contentStyle={TOOLTIP_STYLE} formatter={(v: any) => [fmt(v) + " " + unit, "平均"]} />
        <Bar dataKey="avg" fill={PRIMARY} radius={[0, 4, 4, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
