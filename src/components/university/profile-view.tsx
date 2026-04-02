"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sparkles, Star, TrendingUp, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { UNIVERSITIES } from "@/data/universities";
import { FIELDS, fmt } from "@/data/fields";
import { DeviationBar } from "@/components/charts/deviation-bar";
import { TrendLineChart } from "@/components/charts/trend-line";
import { UniversityRadar } from "@/components/charts/university-radar";
import { TRENDS } from "@/data/trends";
import { generateInsights } from "@/lib/insights";
import { useMyUniversity } from "@/context/my-university";

const TYPE_BADGE: Record<string, string> = {
  "国立": "bg-badge-kokuritsu-bg text-badge-kokuritsu-text border border-badge-kokuritsu-border",
  "公立": "bg-badge-kouritsu-bg text-badge-kouritsu-text border border-badge-kouritsu-border",
  "私立": "bg-badge-shiritsu-bg text-badge-shiritsu-text border border-badge-shiritsu-border",
};

const INSIGHT_ICONS: Record<string, string> = {
  trophy: "🏆",
  up: "📈",
  down: "📉",
  star: "⭐",
  alert: "⚠️",
  target: "🎯",
};

export function ProfileView({ initialName }: { initialName: string }) {
  const router = useRouter();
  const { myUniv, setMyUnivByName } = useMyUniversity();
  const [selectedName, setSelectedName] = useState(
    UNIVERSITIES.find((u) => u.name === initialName)?.name || UNIVERSITIES[0].name
  );
  const [deviationTab, setDeviationTab] = useState("all");
  const [trendMetric, setTrendMetric] = useState<
    "jointAmt" | "jointCount" | "ventures" | "patentApp" | "kakenhi"
  >("jointAmt");

  const univData = useMemo(() => {
    const u = UNIVERSITIES.find((x) => x.name === selectedName);
    if (!u) return null;
    const allUniversities = UNIVERSITIES;
    const sameType = UNIVERSITIES.filter((x) => x.type === u.type);
    const ranks: Record<string, number> = {};
    const typeRanks: Record<string, number> = {};

    FIELDS.forEach((f) => {
      const key = f.key as string;
      const allSorted = [...allUniversities].sort(
        (a, b) => (b[f.key] as number) - (a[f.key] as number)
      );
      ranks[key] = allSorted.findIndex((x) => x.name === u.name) + 1;
      const typeSorted = [...sameType].sort(
        (a, b) => (b[f.key] as number) - (a[f.key] as number)
      );
      typeRanks[key] = typeSorted.findIndex((x) => x.name === u.name) + 1;
    });

    return { u, allUniversities, sameType, ranks, typeRanks };
  }, [selectedName]);

  if (!univData) return <p>大学が見つかりません</p>;

  const { u, allUniversities, sameType, ranks, typeRanks } = univData;
  const isMyUniversity = myUniv?.name === u.name;
  const peerGroup = deviationTab === "all" ? allUniversities : sameType;
  const insights = generateInsights(u);

  const metricLabels: Record<string, string> = {
    jointAmt: "共同研究受入額",
    jointCount: "共同研究件数",
    ventures: "ベンチャー数",
    patentApp: "特許出願件数",
    kakenhi: "科研費",
  };

  const metricUnits: Record<string, string> = {
    jointAmt: "億円",
    jointCount: "件",
    ventures: "社",
    patentApp: "件",
    kakenhi: "億円",
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header with University Selector */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-2xl font-bold">{u.name}</h1>
            {isMyUniversity && <Star className="w-5 h-5 fill-amber-400 text-amber-400" />}
          </div>
          <div className="flex items-center gap-3">
            <Badge className={TYPE_BADGE[u.type]}>{u.type}</Badge>
            <span className="text-sm text-muted-foreground">{u.pref}</span>
            <span className="text-sm text-muted-foreground">{u.area}</span>
            {isMyUniversity ? (
              <span className="inline-flex items-center gap-1 text-xs text-success font-medium">
                <Check className="w-3 h-3" />
                マイ大学
              </span>
            ) : (
              <Button
                variant="outline"
                size="sm"
                className="h-7 text-xs gap-1"
                onClick={() => setMyUnivByName(selectedName)}
              >
                <Star className="w-3 h-3" />
                マイ大学に設定
              </Button>
            )}
          </div>
        </div>
        <Select
          value={selectedName}
          onValueChange={(v) => {
            if (v) {
              setSelectedName(v);
              router.push(`/university/${encodeURIComponent(v)}`);
            }
          }}
        >
          <SelectTrigger className="w-[280px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {UNIVERSITIES.map((univ) => (
              <SelectItem key={univ.name} value={univ.name}>
                {univ.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Section 1: Deviation Bar Chart */}
      <Card className="shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-sm font-medium">全指標の偏差値（通知表）</CardTitle>
          <p className="text-xs text-muted-foreground mt-1">
            50を基準として、大学の相対的な立場を可視化
          </p>
        </CardHeader>
        <CardContent>
          <Tabs value={deviationTab} onValueChange={setDeviationTab}>
            <TabsList className="mb-4">
              <TabsTrigger value="all">全国基準</TabsTrigger>
              <TabsTrigger value="type">同設置区分基準</TabsTrigger>
            </TabsList>
            <TabsContent value={deviationTab}>
              <DeviationBar university={u} peerGroup={peerGroup} height={280} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Section 2: Indicator List Table */}
      <Card className="shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-sm font-medium">指標一覧</CardTitle>
          <p className="text-xs text-muted-foreground mt-1">
            各指標の実績値、全国順位、同設置区分順位、偏差値
          </p>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-b">
                  <TableHead className="text-xs font-medium text-muted-foreground w-[120px]">
                    指標
                  </TableHead>
                  <TableHead className="text-xs font-medium text-muted-foreground text-right w-[100px]">
                    実績値
                  </TableHead>
                  <TableHead className="text-xs font-medium text-muted-foreground text-right w-[80px]">
                    全国順位
                  </TableHead>
                  <TableHead className="text-xs font-medium text-muted-foreground text-right w-[100px]">
                    {u.type}内順位
                  </TableHead>
                  <TableHead className="text-xs font-medium text-muted-foreground text-right w-[80px]">
                    偏差値
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {FIELDS.map((field) => {
                  const value = u[field.key] as number;
                  const allSorted = [...allUniversities].sort(
                    (a, b) => (b[field.key] as number) - (a[field.key] as number)
                  );
                  const allVals = allSorted.map((x) => x[field.key] as number).filter(Boolean);
                  const mean = allVals.reduce((a, b) => a + b, 0) / allVals.length;
                  const std = Math.sqrt(allVals.reduce((a, b) => a + (b - mean) ** 2, 0) / allVals.length);
                  const dev = std > 0 ? ((value - mean) / std) * 10 + 50 : 50;

                  return (
                    <TableRow
                      key={field.key as string}
                      className="border-b text-sm"
                    >
                      <TableCell className="font-medium">{field.label}</TableCell>
                      <TableCell className="text-right tabular-nums">
                        {fmt(value)} {field.unit}
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {ranks[field.key as string]}/{allUniversities.length}位
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {typeRanks[field.key as string]}/{sameType.length}位
                      </TableCell>
                      <TableCell className="text-right tabular-nums font-semibold">
                        {(Math.round(dev * 10) / 10).toFixed(1)}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Section 3: Trend Charts */}
      {TRENDS[u.name] && (
        <Card className="shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary" />
              経年トレンド（2023–2026）
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <label className="text-xs font-medium text-muted-foreground block mb-2">
                指標を選択
              </label>
              <Select
                value={trendMetric}
                onValueChange={(v) => {
                  const metric = v as "jointAmt" | "jointCount" | "ventures" | "patentApp" | "kakenhi";
                  setTrendMetric(metric);
                }}
              >
                <SelectTrigger className="w-[200px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="jointAmt">共同研究受入額</SelectItem>
                  <SelectItem value="jointCount">共同研究件数</SelectItem>
                  <SelectItem value="ventures">ベンチャー数</SelectItem>
                  <SelectItem value="patentApp">特許出願件数</SelectItem>
                  <SelectItem value="kakenhi">科研費</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <TrendLineChart
              universityNames={[u.name]}
              metricKey={trendMetric}
              metricLabel={metricLabels[trendMetric]}
              unit={metricUnits[trendMetric]}
              height={240}
            />
          </CardContent>
        </Card>
      )}

      {/* Section 4: AI Insights */}
      <Card className="shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-500" />
            AI分析サマリー
          </CardTitle>
          <p className="text-xs text-muted-foreground mt-1">自動分析による主要なインサイト</p>
        </CardHeader>
        <CardContent className="space-y-3">
          {insights.map((insight, idx) => (
            <div
              key={idx}
              className={`p-3 rounded-lg border text-sm leading-relaxed ${
                insight.tone === "positive"
                  ? "bg-success/5 dark:bg-success/10 border-success/30 dark:border-success/40"
                  : insight.tone === "negative"
                  ? "bg-destructive/5 dark:bg-destructive/10 border-destructive/30 dark:border-destructive/40"
                  : "bg-muted/50 dark:bg-muted/30 border-border"
              }`}
            >
              <span className="mr-2">{INSIGHT_ICONS[insight.icon]}</span>
              <span>{insight.text}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Section 5: Radar Chart */}
      <Card className="shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-sm font-medium">同設置区分との比較（レーダー）</CardTitle>
        </CardHeader>
        <CardContent>
          <UniversityRadar universities={[u]} height={340} />
        </CardContent>
      </Card>
    </div>
  );
}
