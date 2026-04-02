"use client";

import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceLine,
  Cell,
  Label,
} from "recharts";
import { TOOLTIP_STYLE, GRID_STYLE, TYPE_PALETTE, PRIMARY } from "@/lib/chart-tokens";
import type { University } from "@/data/universities";

interface Datum {
  name: string;
  x: number;
  y: number;
  type: string;
  isMyUniv: boolean;
}

interface Props {
  data: University[];
  yKey: keyof University;
  yLabel: string;
  yUnit: string;
  myUnivName?: string;
  height?: number;
}

const TYPE_FILL = TYPE_PALETTE;

export function PositioningMap({
  data,
  yKey,
  yLabel,
  yUnit,
  myUnivName,
  height = 300,
}: Props) {
  const points: Datum[] = data.map((u) => ({
    name: u.name,
    x: u.researchers,
    y: u[yKey] as number,
    type: u.type,
    isMyUniv: u.name === myUnivName,
  }));

  // Compute medians for quadrant lines
  const xs = points.map((p) => p.x).sort((a, b) => a - b);
  const ys = points.map((p) => p.y).sort((a, b) => a - b);
  const medX = xs[Math.floor(xs.length / 2)];
  const medY = ys[Math.floor(ys.length / 2)];

  // Find my univ point
  const myPoint = points.find((p) => p.isMyUniv);

  return (
    <ResponsiveContainer width="100%" height={height}>
      <ScatterChart margin={{ top: 12, right: 20, bottom: 32, left: 16 }}>
        <CartesianGrid
          {...GRID_STYLE}
          strokeOpacity={0.6}
        />
        <XAxis
          type="number"
          dataKey="x"
          tick={{ fontSize: 10, fill: "oklch(0.50 0.02 260)" }}
          axisLine={{ stroke: "oklch(0.88 0.01 260)" }}
          tickLine={false}
        >
          <Label
            value="研究者数（人）"
            position="bottom"
            offset={16}
            style={{ fontSize: 11, fill: "oklch(0.45 0.02 260)" }}
          />
        </XAxis>
        <YAxis
          type="number"
          dataKey="y"
          tick={{ fontSize: 10, fill: "oklch(0.50 0.02 260)" }}
          axisLine={false}
          tickLine={false}
          width={50}
        >
          <Label
            value={`${yLabel}（${yUnit}）`}
            angle={-90}
            position="insideLeft"
            offset={-4}
            style={{ fontSize: 11, fill: "oklch(0.45 0.02 260)", textAnchor: "middle" }}
          />
        </YAxis>

        {/* Quadrant reference lines */}
        <ReferenceLine
          x={medX}
          stroke="oklch(0.80 0.01 260)"
          strokeDasharray="6 4"
          strokeWidth={1}
        />
        <ReferenceLine
          y={medY}
          stroke="oklch(0.80 0.01 260)"
          strokeDasharray="6 4"
          strokeWidth={1}
        />

        <Tooltip
          contentStyle={TOOLTIP_STYLE}
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          content={({ active, payload }: any) => {
            if (!active || !payload?.length) return null;
            const d = payload[0].payload as Datum;
            return (
              <div style={TOOLTIP_STYLE}>
                <p style={{ fontWeight: 600, marginBottom: 4 }}>{d.name}</p>
                <p style={{ color: "oklch(0.50 0.02 260)" }}>
                  研究者数: {d.x.toLocaleString()}人
                </p>
                <p style={{ color: "oklch(0.50 0.02 260)" }}>
                  {yLabel}: {d.y.toLocaleString()}{yUnit}
                </p>
              </div>
            );
          }}
        />

        {/* Other universities */}
        <Scatter data={points.filter((p) => !p.isMyUniv)} shape="circle">
          {points
            .filter((p) => !p.isMyUniv)
            .map((p, i) => (
              <Cell
                key={i}
                fill={TYPE_FILL[p.type] ?? "oklch(0.70 0.05 260)"}
                fillOpacity={0.35}
                r={4}
              />
            ))}
        </Scatter>

        {/* My university (on top, larger, highlighted) */}
        {myPoint && (
          <Scatter
            data={[myPoint]}
            shape="diamond"
          >
            <Cell
              fill={PRIMARY}
              fillOpacity={1}
              r={8}
              stroke="white"
              strokeWidth={2}
            />
          </Scatter>
        )}
      </ScatterChart>
    </ResponsiveContainer>
  );
}
