"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Search, Star } from "lucide-react";
import { useMyUniversity } from "@/context/my-university";
import { UNIVERSITIES, AREAS, type University } from "@/data/universities";
import { FIELDS, fmt } from "@/data/fields";
import { deviation } from "@/lib/stats";

const TYPE_BADGE: Record<string, string> = {
  "国立": "bg-badge-kokuritsu-bg text-badge-kokuritsu-text border border-badge-kokuritsu-border",
  "公立": "bg-badge-kouritsu-bg text-badge-kouritsu-text border border-badge-kouritsu-border",
  "私立": "bg-badge-shiritsu-bg text-badge-shiritsu-text border border-badge-shiritsu-border",
};

export default function RankingPage() {
  const { myUniv } = useMyUniversity();
  const [metric, setMetric] = useState<keyof University>("jointAmt");
  const [typeFilter, setTypeFilter] = useState("");
  const [areaFilter, setAreaFilter] = useState("");
  const [search, setSearch] = useState("");
  const [showOnlyNearMy, setShowOnlyNearMy] = useState(true);

  const field = FIELDS.find((f) => f.key === metric)!;

  const ranked = useMemo(() => {
    let d = UNIVERSITIES;
    // フィルタロジック修正: "all"の場合はスキップ
    if (typeFilter && typeFilter !== "all") {
      d = d.filter((u) => u.type === typeFilter);
    }
    if (areaFilter && areaFilter !== "all") {
      d = d.filter((u) => u.area === areaFilter);
    }
    if (search) {
      d = d.filter((u) => u.name.includes(search));
    }
    return [...d].sort((a, b) => (b[metric] as number) - (a[metric] as number));
  }, [typeFilter, areaFilter, search, metric]);

  // 偏差値計算
  const metricValues = ranked.map((u) => u[metric] as number);

  const calculateDevi = (value: number): number => {
    return deviation(metricValues, value);
  };

  // マイ大学±5位表示用の絞り込み
  const displayRanked = useMemo(() => {
    if (!myUniv || !showOnlyNearMy) return ranked;
    const myIdx = ranked.findIndex((u) => u.name === myUniv.name);
    if (myIdx === -1) return ranked;
    const start = Math.max(0, myIdx - 5);
    const end = Math.min(ranked.length, myIdx + 6);
    return ranked.slice(start, end);
  }, [ranked, myUniv, showOnlyNearMy]);

  return (
    <div className="space-y-4 max-w-7xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">ランキング</h2>
      </div>

      {/* 指標選択 */}
      <div className="flex flex-wrap items-center gap-3 overflow-x-auto">
        <Select value={metric as string} onValueChange={(v) => { if (v) setMetric(v as keyof University); }}>
          <SelectTrigger className="w-[200px] font-medium text-sm">
            <SelectValue>{field.label}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            {FIELDS.map((f) => (
              <SelectItem key={f.key as string} value={f.key as string}>{f.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={typeFilter} onValueChange={(v) => setTypeFilter(v ?? "")}>
          <SelectTrigger className="w-[140px] text-sm">
            <SelectValue placeholder="すべての種別" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">すべての種別</SelectItem>
            <SelectItem value="国立">国立</SelectItem>
            <SelectItem value="公立">公立</SelectItem>
            <SelectItem value="私立">私立</SelectItem>
          </SelectContent>
        </Select>

        <Select value={areaFilter} onValueChange={(v) => setAreaFilter(v ?? "")}>
          <SelectTrigger className="w-[140px] text-sm">
            <SelectValue placeholder="すべての地方" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">すべての地方</SelectItem>
            {AREAS.map((a) => (
              <SelectItem key={a} value={a}>{a}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="検索..."
            className="pl-9 w-48 text-sm"
          />
        </div>

        {/* マイ大学連動トグル */}
        {myUniv && (
          <button
            onClick={() => setShowOnlyNearMy(!showOnlyNearMy)}
            className={`ml-auto px-3 py-2 text-sm font-medium rounded-md transition-colors ${
              showOnlyNearMy
                ? "bg-primary text-white"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            {showOnlyNearMy ? `マイ大学±5位を表示` : "全順位を表示"}
          </button>
        )}
      </div>

      {/* ランキング表 */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-0">
          <div className="overflow-auto max-h-[calc(100vh-280px)]">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-muted/80 backdrop-blur-sm">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground w-12">#</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground">大学名</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground w-20">種別</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground w-20">地方</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-muted-foreground w-40">
                    {field.label}
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-muted-foreground w-20">研究者数</th>
                </tr>
              </thead>
              <tbody>
                {displayRanked.map((u) => {
                  const absIdx = ranked.findIndex((r) => r.name === u.name);
                  const isMyUniv = myUniv?.name === u.name;
                  const devi = calculateDevi(u[metric] as number);

                  return (
                    <tr
                      key={u.name}
                      className={`border-t border-border transition-colors ${
                        isMyUniv
                          ? "bg-primary/7 hover:bg-primary/12"
                          : "hover:bg-accent/50"
                      }`}
                    >
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center justify-center w-7 h-7 rounded font-bold text-xs ${
                            absIdx < 3
                              ? "bg-primary text-white"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {absIdx + 1}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-medium">
                        <div className="flex items-center gap-2">
                          {isMyUniv && <Star className="w-3.5 h-3.5 fill-primary text-primary" />}
                          <Link
                            href={`/university/${encodeURIComponent(u.name)}`}
                            className="hover:text-primary hover:underline"
                          >
                            {u.name}
                          </Link>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant="secondary" className={TYPE_BADGE[u.type]}>
                          {u.type}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">{u.area}</td>
                      <td className="px-4 py-3 text-right">
                        <div className="font-semibold">
                          {fmt(u[metric] as number)}
                          <span className="text-xs text-muted-foreground ml-1">{field.unit}</span>
                        </div>
                        <div className="text-xs text-muted-foreground mt-0.5">
                          偏差値 {devi.toFixed(1)}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right text-muted-foreground">{fmt(u.researchers)}</td>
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
