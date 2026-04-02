"use client";

import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { UNIVERSITIES, CHART_COLORS, type University } from "@/data/universities";
import { FIELDS } from "@/data/fields";

interface Props {
  universities: University[];
  height?: number;
}

export function UniversityRadar({ universities, height = 350 }: Props) {
  // 動的に軸を決定: 比較対象の大学で差異が大きい指標を優先
  const allKeys: (keyof University)[] = [
    "jointCount", "jointAmt", "largeJoint", "contractCount", "contractAmt",
    "ventures", "patentApp", "patentLic", "kakenhi", "ura",
  ];

  // 全大学基準でパーセンタイルを計算（比較時は設置区分をまたぐ）
  const allValues: Record<string, number[]> = {};
  allKeys.forEach((k) => {
    allValues[k] = UNIVERSITIES.map((u) => (u[k] as number) || 0).sort((a, b) => a - b);
  });

  const getPercentile = (k: keyof University, val: number): number => {
    const sorted = allValues[k];
    if (!sorted || sorted.length === 0) return 0;
    const rank = sorted.filter((v) => v <= val).length;
    return +((rank / sorted.length) * 100).toFixed(1);
  };

  // 差異スコアを計算し、大きい順に上位8軸を選択
  const diffs = allKeys.map((k) => {
    const pcts = universities.map((u) => getPercentile(k, (u[k] as number) || 0));
    const maxP = Math.max(...pcts);
    const minP = Math.min(...pcts);
    const avgP = pcts.reduce((a, b) => a + b, 0) / pcts.length;
    // 差異 + 平均値の重み（差異が同じなら実績が高い方を優先）
    return { key: k, diff: maxP - minP, avg: avgP };
  });

  // 差異が大きい指標を優先、ただし最低8軸は確保
  diffs.sort((a, b) => b.diff - a.diff || b.avg - a.avg);
  const selectedKeys = diffs.slice(0, 8).map((d) => d.key);

  // 軸ラベルの並び順を元のFIELDS順に戻す（見やすさのため）
  const orderedKeys = allKeys.filter((k) => selectedKeys.includes(k));

  const data = orderedKeys.map((k) => {
    const label = FIELDS.find((f) => f.key === k)?.label || String(k);
    const obj: Record<string, string | number> = { metric: label };

    universities.forEach((u) => {
      const val = (u[k] as number) || 0;
      obj[u.name] = getPercentile(k, val);
      obj[`${u.name}_raw`] = val;
    });
    return obj;
  });

  // カスタムツールチップ
  const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string; payload: Record<string, string | number> }>; label?: string }) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="rounded-lg border border-border bg-card shadow-lg px-3 py-2 text-xs">
        <p className="font-semibold mb-1.5 text-foreground">{label}</p>
        {payload.map((entry) => {
          const rawKey = `${entry.name}_raw`;
          const rawVal = entry.payload?.[rawKey];
          const field = FIELDS.find((f) => f.label === label);
          const unit = field?.unit || "";
          return (
            <div key={entry.name} className="flex items-center gap-2 py-0.5">
              <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: entry.color }} />
              <span className="text-muted-foreground">{entry.name}:</span>
              <span className="font-medium text-foreground">
                {typeof rawVal === "number" ? rawVal.toLocaleString() : rawVal}{unit}
              </span>
              <span className="text-muted-foreground/70">({entry.value}%ile)</span>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RadarChart data={data}>
        <PolarGrid stroke="oklch(0.90 0.005 260)" />
        <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11, fill: "oklch(0.50 0.02 260)" }} />
        <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
        {universities.map((u, i) => (
          <Radar
            key={u.name}
            name={u.name}
            dataKey={u.name}
            stroke={CHART_COLORS[i % CHART_COLORS.length]}
            fill={CHART_COLORS[i % CHART_COLORS.length]}
            fillOpacity={0.15}
            strokeWidth={2}
          />
        ))}
        <Tooltip content={<CustomTooltip />} />
        <Legend />
      </RadarChart>
    </ResponsiveContainer>
  );
}
