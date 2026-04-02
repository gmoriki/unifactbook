"use client";

import { useState, useMemo } from "react";
import { Plus, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { UNIVERSITIES, CHART_COLORS } from "@/data/universities";
import { FIELDS, fmt } from "@/data/fields";
import { TRENDS } from "@/data/trends";
import { useMyUniversity } from "@/context/my-university";
import { UniversityRadar } from "@/components/charts/university-radar";
import { TrendLineChart } from "@/components/charts/trend-line";

export default function ComparePage() {
  const { myUniv } = useMyUniversity();
  const [names, setNames] = useState<string[]>(() => {
    const firstUniv = myUniv?.name ?? "東京大学";
    return [firstUniv, "京都大学"];
  });

  const [trendMetric, setTrendMetric] = useState<"jointAmt" | "ventures" | "patentApp">("jointAmt");

  const univs = useMemo(
    () => names.map((n) => UNIVERSITIES.find((u) => u.name === n)).filter(Boolean),
    [names]
  ) as typeof UNIVERSITIES;

  // ランキングデータ生成（各指標ごと）
  const rankings = useMemo(() => {
    const result: Record<string, Record<string, number>> = {};
    const allFields = [
      { key: "researchers" as const, label: "研究者数" },
      ...FIELDS,
    ];
    allFields.forEach((f) => {
      const sorted = [...UNIVERSITIES].sort((a, b) => (b[f.key] as number) - (a[f.key] as number));
      result[f.key] = {};
      sorted.forEach((u, idx) => {
        result[f.key][u.name] = idx + 1;
      });
    });
    return result;
  }, []);

  const setName = (i: number, v: string) => {
    const next = [...names];
    next[i] = v;
    setNames(next);
  };

  const addUniversity = () => {
    if (names.length < 4) {
      // 既に選択済みでない大学から次を選ぶ
      const next = UNIVERSITIES.find((u) => !names.includes(u.name));
      setNames([...names, next?.name ?? UNIVERSITIES[0].name]);
    }
  };

  const removeUniversity = (i: number) => {
    if (names.length > 2) {
      setNames(names.filter((_, idx) => idx !== i));
    }
  };

  // トレンドラインで表示する大学（TRENDSに存在するもののみ）
  const trendUnivs = names.filter((n) => TRENDS[n]);

  const trendMetricLabel =
    trendMetric === "jointAmt"
      ? "共同研究受入額"
      : trendMetric === "ventures"
        ? "ベンチャー数"
        : "特許出願件数";

  const trendMetricUnit =
    trendMetric === "jointAmt" ? "億円" : trendMetric === "ventures" ? "社" : "件";

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight">大学比較</h2>
        <p className="text-sm text-muted-foreground">2〜4大学を同時に比較して差異を把握</p>
      </div>

      {/* University selectors */}
      <Card className="shadow-sm">
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-end gap-3">
              {names.map((name, i) => (
                <div key={i} className="flex items-end gap-2">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-muted-foreground">
                      大学 {i + 1}
                    </label>
                    <Select value={name} onValueChange={(v) => v && setName(i, v)}>
                      <SelectTrigger className="w-[220px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {UNIVERSITIES.map((u) => (
                          <SelectItem key={u.name} value={u.name}>
                            {u.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  {names.length > 2 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeUniversity(i)}
                      className="px-2 h-9 text-muted-foreground hover:text-destructive"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              ))}
              {names.length < 4 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={addUniversity}
                  className="gap-1.5 h-9"
                >
                  <Plus className="w-4 h-4" />
                  大学を追加
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Radar Chart */}
        <Card className="shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-sm">レーダーチャート</CardTitle>
          </CardHeader>
          <CardContent>
            <UniversityRadar universities={univs} height={320} />
          </CardContent>
        </Card>

        {/* Trend Line Chart */}
        {trendUnivs.length > 0 && (
          <Card className="shadow-sm">
            <CardHeader className="pb-4 flex flex-row items-center justify-between">
              <CardTitle className="text-sm">経年推移</CardTitle>
              <select
                value={trendMetric}
                onChange={(e) =>
                  setTrendMetric(
                    e.target.value as "jointAmt" | "ventures" | "patentApp"
                  )
                }
                className="text-xs px-2 py-1 border border-border rounded-md bg-white"
              >
                <option value="jointAmt">共同研究受入額</option>
                <option value="ventures">ベンチャー数</option>
                <option value="patentApp">特許出願件数</option>
              </select>
            </CardHeader>
            <CardContent>
              <TrendLineChart
                universityNames={trendUnivs}
                metricKey={trendMetric}
                metricLabel={trendMetricLabel}
                unit={trendMetricUnit}
                height={280}
              />
            </CardContent>
          </Card>
        )}
      </div>

      {/* Comparison Table */}
      <Card className="shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-sm">全指標比較表</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-white border-b border-border">
                <tr>
                  <th className="px-3 py-2.5 text-left text-xs font-medium text-muted-foreground">
                    指標
                  </th>
                  {univs.map((u, i) => {
                    const TYPE_BADGE: Record<string, string> = {
                      "国立": "text-badge-kokuritsu-text",
                      "公立": "text-badge-kouritsu-text",
                      "私立": "text-badge-shiritsu-text",
                    };
                    return (
                      <th
                        key={u.name}
                        className={`px-3 py-2.5 text-right text-xs font-medium whitespace-nowrap ${TYPE_BADGE[u.type] || CHART_COLORS[i % CHART_COLORS.length]}`}
                        style={!TYPE_BADGE[u.type] ? { color: CHART_COLORS[i % CHART_COLORS.length] } : {}}
                      >
                        {u.name}
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {[
                  { key: "researchers" as const, label: "研究者数", unit: "人" },
                  ...FIELDS,
                ].map((f) => {
                  const vals = univs.map((u) => u[f.key] as number);
                  const maxVal = Math.max(...vals);
                  return (
                    <tr key={f.key as string} className="border-t border-border hover:bg-primary/3">
                      <td className="px-3 py-2.5 font-medium text-left">
                        {f.label}
                        <span className="text-xs text-muted-foreground ml-1">
                          ({f.unit})
                        </span>
                      </td>
                      {univs.map((u, i) => {
                        const v = u[f.key] as number;
                        const rank = rankings[f.key]?.[u.name] ?? "-";
                        const isMax = v === maxVal && maxVal > 0;
                        return (
                          <td
                            key={i}
                            className={`px-3 py-2.5 text-right ${
                              isMax
                                ? "font-semibold bg-primary/5"
                                : ""
                            }`}
                          >
                            <div className="font-medium">{fmt(v)}</div>
                            <div className="text-xs text-muted-foreground">
                              全国{rank}位
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
