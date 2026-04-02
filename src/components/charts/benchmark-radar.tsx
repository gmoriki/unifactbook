"use client";

import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { TOOLTIP_STYLE, PRIMARY } from "@/lib/chart-tokens";

interface RadarDatum {
  metric: string;
  myScore: number;
  peerAvg: number;
}

interface Props {
  data: RadarDatum[];
  myName: string;
  peerLabel: string;
  height?: number;
}

export function BenchmarkRadar({ data, myName, peerLabel, height = 300 }: Props) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <RadarChart data={data} outerRadius="70%">
        <PolarGrid stroke="oklch(0.88 0.01 260)" />
        <PolarAngleAxis
          dataKey="metric"
          tick={{ fontSize: 11, fill: "oklch(0.45 0.02 260)" }}
        />
        <PolarRadiusAxis domain={[20, 80]} tick={false} axisLine={false} />
        <Radar
          name={peerLabel}
          dataKey="peerAvg"
          stroke="oklch(0.70 0.10 160)"
          fill="oklch(0.70 0.10 160)"
          fillOpacity={0.08}
          strokeWidth={1.5}
          strokeDasharray="4 4"
        />
        <Radar
          name={myName}
          dataKey="myScore"
          stroke={PRIMARY}
          fill={PRIMARY}
          fillOpacity={0.15}
          strokeWidth={2}
        />
        <Tooltip
          contentStyle={TOOLTIP_STYLE}
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          formatter={(value: any, name: any) => [`偏差値 ${Number(value).toFixed(1)}`, name]}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
