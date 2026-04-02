"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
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
  Building2,
  FlaskConical,
  Lightbulb,
  FileText,
  Activity,
  MapPin,
  Users,
  ChevronUp,
  ChevronDown,
  ChevronRight,
  X,
} from "lucide-react";
import { UNIVERSITIES, type University } from "@/data/universities";
import { FIELDS, fmt } from "@/data/fields";
import { TRENDS, AGG_TRENDS, type TrendPoint } from "@/data/trends";
import { AREA_DATA, TYPE_DATA, AREA_ORDER } from "@/data/aggregates";
import { TrendLineChart } from "@/components/charts/trend-line";
import { AggAreaChart } from "@/components/charts/area-trend";
import { YoYBarChart } from "@/components/charts/yoy-bar";
import { TypeDonutChart } from "@/components/charts/type-donut";
import { AreaHBarChart } from "@/components/charts/area-bar";
import { PositioningMap } from "@/components/charts/positioning-map";
import { BenchmarkRadar } from "@/components/charts/benchmark-radar";
import { useMyUniversity } from "@/context/my-university";
import { generateInsights, generateGlobalInsights, computeDeviations } from "@/lib/insights";
import { deviation } from "@/lib/stats";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { UniversitySelector, TYPE_BADGE } from "@/components/dashboard/university-selector";
import { InsightsSection } from "@/components/dashboard/insights-section";

// ── Constants ──

const TYPE_BADGE_PAGE: Record<string, string> = {
  "国立": "bg-badge-kokuritsu-bg text-badge-kokuritsu-text border border-badge-kokuritsu-border",
  "公立": "bg-badge-kouritsu-bg text-badge-kouritsu-text border border-badge-kouritsu-border",
  "私立": "bg-badge-shiritsu-bg text-badge-shiritsu-text border border-badge-shiritsu-border",
};

// ── Helpers ──

function pct(cur: number, prev: number): number | null {
  if (!prev) return null;
  return ((cur - prev) / prev) * 100;
}

function univRank(key: keyof University, name: string): number {
  const sorted = [...UNIVERSITIES].sort((a, b) => (b[key] as number) - (a[key] as number));
  return sorted.findIndex((u) => u.name === name) + 1;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// MAIN DASHBOARD
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export default function DashboardPage() {
  const { myUniv, setMyUnivByName, clearMyUniv } = useMyUniversity();
  const [showSelector, setShowSelector] = useState(false);
  const [metric, setMetric] = useState<keyof University>("jointAmt");
  const [showMore, setShowMore] = useState(false);

  const field = FIELDS.find((f) => f.key === metric)!;
  const a26 = AGG_TRENDS.find((a) => a.year === 2026)!;
  const a25 = AGG_TRENDS.find((a) => a.year === 2025)!;

  // ── Insights ──
  const insights = useMemo(() => myUniv ? generateInsights(myUniv) : generateGlobalInsights(), [myUniv]);

  // ── Benchmark radar data ──
  const radarData = useMemo(() => {
    if (!myUniv) return [];
    const peerGroup = UNIVERSITIES;
    const byType = UNIVERSITIES.filter((u) => u.type === myUniv.type && u.name !== myUniv.name);
    const myDev = computeDeviations(myUniv, peerGroup);
    const keys: { key: keyof typeof myDev; label: string }[] = [
      { key: "jointAmt", label: "共同研究額" },
      { key: "jointCount", label: "共同研究数" },
      { key: "ventures", label: "ベンチャー" },
      { key: "patentApp", label: "特許出願" },
      { key: "kakenhi", label: "科研費" },
      { key: "contractCount", label: "受託研究" },
    ];
    const typeDevAvg: Record<string, number> = {};
    for (const { key } of keys) {
      const vals = byType.map((u) => {
        const vals = peerGroup.map((p) => p[key] as number);
        return deviation(vals, u[key] as number);
      });
      typeDevAvg[key] = vals.length > 0 ? vals.reduce((a, b) => a + b) / vals.length : 50;
    }
    return keys.map(({ key, label }) => ({
      metric: label,
      myScore: myDev[key],
      peerAvg: typeDevAvg[key],
    }));
  }, [myUniv]);

  // ── Ranking: ±5 centered on my university ──
  const allRanked = useMemo(
    () => [...UNIVERSITIES].sort((a, b) => (b[metric] as number) - (a[metric] as number)),
    [metric]
  );

  const { neighborRows } = useMemo(() => {
    if (!myUniv) return { neighborRows: allRanked.slice(0, 20) };
    const idx = allRanked.findIndex((u) => u.name === myUniv.name);
    const start = Math.max(0, idx - 5);
    const end = Math.min(allRanked.length, idx + 6);
    return { neighborRows: allRanked.slice(start, end) };
  }, [myUniv, allRanked]);

  // ── Donut / bar for below-fold ──
  const typeDonut = Object.entries(TYPE_DATA).map(([name, d]) => ({ name, value: d.ja }));
  const typeTotal = typeDonut.reduce((s, d) => s + d.value, 0);
  const areaBar = AREA_ORDER.map((name) => ({ name, value: AREA_DATA[name]?.ja ?? 0 }));

  // ── YoY ──
  const yoyData = [
    { name: "共同研究件数", value: pct(a26.totalJointCount, a25.totalJointCount) ?? 0 },
    { name: "共同研究受入額", value: pct(a26.totalJointAmt, a25.totalJointAmt) ?? 0 },
    { name: "受託研究件数", value: pct(a26.totalContractCount, a25.totalContractCount) ?? 0 },
    { name: "ベンチャー数", value: pct(a26.totalVentures, a25.totalVentures) ?? 0 },
    { name: "研究者数", value: pct(a26.totalResearchers, a25.totalResearchers) ?? 0 },
  ];

  // ── Top 5 for trend ──
  const top5Names = useMemo(() => {
    if (myUniv && TRENDS[myUniv.name]) {
      const idx = allRanked.findIndex((u) => u.name === myUniv.name);
      const rivals = allRanked
        .slice(Math.max(0, idx - 2), idx + 3)
        .map((u) => u.name)
        .filter((n) => TRENDS[n]);
      if (!rivals.includes(myUniv.name)) rivals.unshift(myUniv.name);
      return rivals.slice(0, 5);
    }
    return allRanked.slice(0, 5).map((u) => u.name).filter((n) => TRENDS[n]);
  }, [myUniv, allRanked]);

  const trendKey = ["jointCount", "jointAmt", "ventures", "patentApp", "kakenhi"].includes(metric as string)
    ? (metric as keyof TrendPoint)
    : "jointAmt";

  // ── Handle selection ──
  const handleSelect = (name: string) => {
    if (name) setMyUnivByName(name);
    setShowSelector(false);
  };

  if (showSelector) {
    return <UniversitySelector onSelect={handleSelect} />;
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // RENDER
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  return (
    <div className="space-y-8 max-w-7xl mx-auto">

      {/* ─── HERO SECTION WITH BACKGROUND ─── */}
      <div className="rounded-xl bg-gradient-to-br from-primary/[0.03] to-transparent px-6 py-6 space-y-6">
        {/* HEADER */}
        <div className="flex items-start justify-between gap-5">
          <div>
            {myUniv ? (
              <>
                <div className="flex items-center gap-2 mb-0.5">
                  <Badge variant="secondary" className={`text-xs px-1.5 py-0 ${TYPE_BADGE_PAGE[myUniv.type]}`}>{myUniv.type}</Badge>
                  <span className="text-xs text-muted-foreground flex items-center gap-0.5">
                    <MapPin className="w-3 h-3" />{myUniv.pref} · {myUniv.area}
                  </span>
                </div>
                <h2 className="text-2xl font-bold tracking-tight">{myUniv.name}</h2>
                <p className="text-xs text-muted-foreground">
                  全{UNIVERSITIES.length}大学中の産学連携ポジション
                </p>
              </>
            ) : (
              <>
                <h2 className="text-2xl font-bold tracking-tight">全体概況</h2>
                <p className="text-xs text-muted-foreground">
                  大学ファクトブック 2023–2026 · 全{a26.universities}大学
                </p>
              </>
            )}
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {myUniv && (
              <button onClick={clearMyUniv} className="text-xs text-muted-foreground hover:text-foreground px-2 py-1 rounded hover:bg-accent transition-colors">
                <X className="w-3 h-3 inline mr-0.5" />解除
              </button>
            )}
            <button
              onClick={() => setShowSelector(true)}
              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg transition-all ${
                myUniv
                  ? "text-primary bg-primary/8 hover:bg-primary/15"
                  : "text-white bg-primary hover:bg-primary/90"
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              {myUniv ? "変更" : "マイ大学を選択"}
            </button>
          </div>
        </div>

        {/* ─── KPI ROW ─── */}
        {myUniv ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {(() => {
              const trend = TRENDS[myUniv.name];
              const latest = trend?.[trend.length - 1];
              const prev = trend?.[trend.length - 2];
              return (
                <>
                  <KpiCard label="共同研究受入額" value={myUniv.jointAmt} unit="億円"
                    change={latest && prev ? pct(latest.jointAmt, prev.jointAmt) : null}
                    icon={Activity} rank={univRank("jointAmt", myUniv.name)} totalN={UNIVERSITIES.length} accent />
                  <KpiCard label="共同研究件数" value={myUniv.jointCount} unit="件"
                    change={latest && prev ? pct(latest.jointCount, prev.jointCount) : null}
                    icon={FlaskConical} rank={univRank("jointCount", myUniv.name)} totalN={UNIVERSITIES.length} />
                  <KpiCard label="ベンチャー数" value={myUniv.ventures} unit="社"
                    change={latest && prev ? pct(latest.ventures, prev.ventures) : null}
                    icon={Lightbulb} rank={univRank("ventures", myUniv.name)} totalN={UNIVERSITIES.length} />
                  <KpiCard label="科研費" value={myUniv.kakenhi} unit="億円"
                    change={null}
                    icon={FileText} rank={univRank("kakenhi", myUniv.name)} totalN={UNIVERSITIES.length} />
                  <KpiCard label="研究者数" value={myUniv.researchers} unit="人"
                    change={null}
                    icon={Users} rank={univRank("researchers", myUniv.name)} totalN={UNIVERSITIES.length} />
                </>
              );
            })()}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
              <KpiCard label="対象大学数" value={a26.universities} unit="校" change={pct(a26.universities, a25.universities)} icon={Building2} accent />
              <KpiCard label="共同研究件数" value={a26.totalJointCount} unit="件" change={pct(a26.totalJointCount, a25.totalJointCount)} icon={FlaskConical} subtext={`大学あたり平均 ${Math.round(a26.totalJointCount / a26.universities)}件`} />
              <KpiCard label="共同研究受入額" value={a26.totalJointAmt} unit="億円" change={pct(a26.totalJointAmt, a25.totalJointAmt)} icon={Activity} subtext={`大学あたり平均 ${(a26.totalJointAmt / a26.universities).toFixed(1)}億円`} />
              <KpiCard label="ベンチャー数" value={a26.totalVentures} unit="社" change={pct(a26.totalVentures, a25.totalVentures)} icon={Lightbulb} subtext={`大学あたり平均 ${(a26.totalVentures / a26.universities).toFixed(1)}社`} />
              <KpiCard label="受託研究件数" value={a26.totalContractCount} unit="件" change={pct(a26.totalContractCount, a25.totalContractCount)} icon={FileText} subtext={`大学あたり平均 ${Math.round(a26.totalContractCount / a26.universities)}件`} />
            </div>

            {/* CTA removed — header already has "マイ大学を選択" button */}
          </>
        )}

        {/* ─── INSIGHTS ─── */}
        <InsightsSection insights={insights} />
      </div>

      {/* ─── ROW 2: Radar / Trend + Ranking ─── */}
      {myUniv ? (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
          {/* Benchmark radar */}
          <Card className="lg:col-span-2 shadow-sm">
            <CardHeader className="pb-2 pt-4 px-5">
              <CardTitle className="text-sm font-medium">ベンチマーク比較</CardTitle>
              <p className="text-xs text-muted-foreground">
                偏差値（全大学基準）· 点線={myUniv.type}平均
              </p>
            </CardHeader>
            <CardContent className="px-4 pb-3">
              <BenchmarkRadar data={radarData} myName={myUniv.name} peerLabel={`${myUniv.type}平均`} height={240} />
            </CardContent>
          </Card>

          {/* Ranking ±5 */}
          <Card className="lg:col-span-3 shadow-sm">
            <CardHeader className="pb-2 pt-4 px-5">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-sm font-medium">{field.label}ランキング</CardTitle>
                  <p className="text-xs text-muted-foreground">
                    {myUniv.name}の前後±5位
                  </p>
                </div>
                <Select value={metric as string} onValueChange={(v) => { if (v) setMetric(v as keyof University); }}>
                  <SelectTrigger className="w-[130px] h-7 text-xs">
                    <SelectValue>{field.label}</SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {FIELDS.map((f) => (
                      <SelectItem key={f.key as string} value={f.key as string}>{f.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent className="px-5 pb-4">
              <div className="overflow-auto">
                <table className="w-full text-[12px]">
                  <thead>
                    <tr className="sticky top-0 bg-card/90 backdrop-blur-sm z-10 border-b border-border/40">
                      <th className="px-2 py-1.5 text-left text-xs font-medium text-muted-foreground w-10">#</th>
                      <th className="px-2 py-1.5 text-left text-xs font-medium text-muted-foreground">大学名</th>
                      <th className="px-2 py-1.5 text-left text-xs font-medium text-muted-foreground w-12">種別</th>
                      <th className="px-2 py-1.5 text-right text-xs font-medium text-muted-foreground">{field.label}</th>
                      <th className="px-2 py-1.5 text-right text-xs font-medium text-muted-foreground w-14">偏差値</th>
                    </tr>
                  </thead>
                  <tbody>
                    {neighborRows.map((u) => {
                      const globalIdx = allRanked.findIndex((r) => r.name === u.name);
                      const isMe = u.name === myUniv.name;
                      const vals = UNIVERSITIES.map((x) => x[metric] as number);
                      const dev = deviation(vals, u[metric] as number);
                      return (
                        <tr
                          key={u.name}
                          className={`border-b border-border/30 transition-colors ${
                            isMe ? "bg-primary/7" : "hover:bg-accent/30"
                          }`}
                        >
                          <td className="px-2 py-2">
                            <span className={`inline-flex items-center justify-center w-5 h-5 rounded text-xs font-semibold ${
                              globalIdx < 3 ? "bg-primary text-white" : isMe ? "bg-primary/20 text-primary" : "text-muted-foreground"
                            }`}>
                              {globalIdx + 1}
                            </span>
                          </td>
                          <td className="px-2 py-2 font-medium">
                            <Link href={`/university/${encodeURIComponent(u.name)}`} className={`hover:text-primary transition-colors ${isMe ? "text-primary font-semibold" : ""}`}>
                              {u.name}
                            </Link>
                          </td>
                          <td className="px-2 py-2">
                            <Badge variant="secondary" className={`text-[10px] px-1 py-0 ${TYPE_BADGE[u.type]}`}>{u.type}</Badge>
                          </td>
                          <td className="px-2 py-2 text-right tabular-nums font-medium">
                            {fmt(u[metric] as number)}
                            <span className="text-[11px] text-muted-foreground ml-0.5">{field.unit}</span>
                          </td>
                          <td className="px-2 py-2 text-right">
                            {(() => {
                              const devColor = dev >= 55 ? "text-success" : dev <= 45 ? "text-destructive" : "text-muted-foreground";
                              return <span className={`text-xs font-medium ${devColor}`}>{dev.toFixed(1)}</span>;
                            })()}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <Link href="/ranking" className="flex items-center justify-center gap-1 text-xs text-primary hover:underline mt-2">
                全ランキングを見る <ChevronRight className="w-3 h-3" />
              </Link>
            </CardContent>
          </Card>
        </div>
      ) : (
        /* Global mode: Trend + YoY */
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Card className="shadow-sm">
            <CardHeader className="pb-2 pt-4 px-5">
              <CardTitle className="text-sm font-medium">共同研究受入額の推移（億円）</CardTitle>
              <p className="text-xs text-muted-foreground">全大学合計の経年変化</p>
            </CardHeader>
            <CardContent className="px-5 pb-4">
              <AggAreaChart data={AGG_TRENDS} dataKey="totalJointAmt" label="受入額" unit="億円" color="oklch(0.50 0.18 264)" height={220} />
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="pb-2 pt-4 px-5">
              <CardTitle className="text-sm font-medium">前年比較（2025→2026）</CardTitle>
              <p className="text-xs text-muted-foreground">全大学合計の変化率（%）</p>
            </CardHeader>
            <CardContent className="px-5 pb-4">
              <YoYBarChart data={yoyData} />
            </CardContent>
          </Card>
        </div>
      )}

      {/* ═══════════════════════════════════════
          BELOW FOLD: Progressive disclosure
          ═══════════════════════════════════════ */}

      {!showMore ? (
        <button
          onClick={() => setShowMore(true)}
          className="w-full py-4 text-center text-sm text-muted-foreground hover:text-primary border-t border-border/40 transition-colors flex items-center justify-center gap-2"
        >
          詳細分析を表示
          <ChevronDown className="w-4 h-4" />
        </button>
      ) : (
        <div className="space-y-4">
          {/* ─── Positioning Map + Trend ─── */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <Card className="shadow-sm">
              <CardHeader className="pb-2 pt-4 px-5">
                <CardTitle className="text-sm font-medium">ポジショニングマップ</CardTitle>
                <p className="text-xs text-muted-foreground">
                  横軸=研究者数、縦軸={field.label}
                  {myUniv && <span className="ml-1 text-primary">◆=貴学</span>}
                </p>
              </CardHeader>
              <CardContent className="px-4 pb-3">
                <div className="relative">
                  <PositioningMap
                    data={UNIVERSITIES}
                    yKey={metric}
                    yLabel={field.label}
                    yUnit={field.unit}
                    myUnivName={myUniv?.name}
                    height={280}
                  />
                  <div className="absolute top-4 right-4 text-[10px] text-muted-foreground/40">規模大・高産出</div>
                  <div className="absolute top-4 left-4 text-[10px] text-muted-foreground/40">規模小・高産出</div>
                  <div className="absolute bottom-4 right-4 text-[10px] text-muted-foreground/40">規模大・低産出</div>
                  <div className="absolute bottom-4 left-4 text-[10px] text-muted-foreground/40">規模小・低産出</div>
                </div>
              </CardContent>
            </Card>

            {/* Trend */}
            {top5Names.length > 0 && (
              <Card className="shadow-sm">
                <CardHeader className="pb-2 pt-4 px-5">
                  <CardTitle className="text-sm font-medium">経年トレンド（2023–2026）</CardTitle>
                  <p className="text-xs text-muted-foreground">
                    {myUniv ? `${myUniv.name}と周辺ライバル` : `${field.label} TOP 5`}
                  </p>
                </CardHeader>
                <CardContent className="px-5 pb-4">
                  <TrendLineChart
                    universityNames={top5Names}
                    metricKey={trendKey}
                    metricLabel={field.label}
                    unit={field.unit}
                    height={250}
                  />
                </CardContent>
              </Card>
            )}
          </div>

          {/* ─── Area + Type ─── */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
            <Card className="lg:col-span-3 shadow-sm">
              <CardHeader className="pb-2 pt-4 px-5">
                <CardTitle className="text-sm font-medium">地方別 共同研究受入額（億円）</CardTitle>
                <p className="text-xs text-muted-foreground">
                  2026年度
                  {myUniv && <span className="ml-1 text-primary font-medium">★ {myUniv.area}</span>}
                </p>
              </CardHeader>
              <CardContent className="px-5 pb-4">
                <AreaHBarChart data={areaBar} unit="億円" label="受入額" />
              </CardContent>
            </Card>

            <Card className="lg:col-span-2 shadow-sm">
              <CardHeader className="pb-2 pt-4 px-5">
                <CardTitle className="text-sm font-medium">設置区分別構成</CardTitle>
                <p className="text-xs text-muted-foreground">受入額（億円）· 2026年度</p>
              </CardHeader>
              <CardContent className="px-5 pb-4">
                <TypeDonutChart data={typeDonut} total={typeTotal} />
              </CardContent>
            </Card>
          </div>

          {/* ─── Global mode extras ─── */}
          {!myUniv && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Global ranking TOP 20 */}
              <Card className="shadow-sm">
                <CardHeader className="pb-2 pt-4 px-5">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium">ランキング TOP 20</CardTitle>
                    <Select value={metric as string} onValueChange={(v) => { if (v) setMetric(v as keyof University); }}>
                      <SelectTrigger className="w-[130px] h-7 text-xs">
                        <SelectValue>{field.label}</SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        {FIELDS.map((f) => (
                          <SelectItem key={f.key as string} value={f.key as string}>{f.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </CardHeader>
                <CardContent className="px-5 pb-4">
                  <div className="overflow-auto max-h-[400px]">
                    <table className="w-full text-[12px]">
                      <thead className="sticky top-0 bg-muted/80 backdrop-blur-sm">
                        <tr>
                          <th className="px-2 py-1.5 text-left text-xs font-medium text-muted-foreground">#</th>
                          <th className="px-2 py-1.5 text-left text-xs font-medium text-muted-foreground">大学名</th>
                          <th className="px-2 py-1.5 text-right text-xs font-medium text-muted-foreground">{field.label}</th>
                          <th className="px-2 py-1.5 text-right text-xs font-medium text-muted-foreground w-14">偏差値</th>
                        </tr>
                      </thead>
                      <tbody>
                        {allRanked.slice(0, 20).map((u, i) => {
                          const vals = UNIVERSITIES.map((x) => x[metric] as number);
                          const dev = deviation(vals, u[metric] as number);
                          return (
                            <tr key={u.name} className="border-t border-border/30 hover:bg-accent/30">
                              <td className="px-2 py-1.5">
                                <span className={`inline-flex items-center justify-center w-5 h-5 rounded text-xs font-semibold ${i < 3 ? "bg-primary text-white" : "text-muted-foreground"}`}>
                                  {i + 1}
                                </span>
                              </td>
                              <td className="px-2 py-1.5 font-medium">
                                <Link href={`/university/${encodeURIComponent(u.name)}`} className="hover:text-primary">{u.name}</Link>
                              </td>
                              <td className="px-2 py-1.5 text-right tabular-nums">
                                {fmt(u[metric] as number)}<span className="text-[11px] text-muted-foreground ml-0.5">{field.unit}</span>
                              </td>
                              <td className="px-2 py-1.5 text-right">
                                {(() => {
                                  const devColor = dev >= 55 ? "text-success" : dev <= 45 ? "text-destructive" : "text-muted-foreground";
                                  return <span className={`text-xs font-medium ${devColor}`}>{dev.toFixed(1)}</span>;
                                })()}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              {/* Venture trend */}
              <Card className="shadow-sm">
                <CardHeader className="pb-2 pt-4 px-5">
                  <CardTitle className="text-sm font-medium">ベンチャー数の推移</CardTitle>
                  <p className="text-xs text-muted-foreground">全大学合計</p>
                </CardHeader>
                <CardContent className="px-5 pb-4">
                  <AggAreaChart data={AGG_TRENDS} dataKey="totalVentures" label="ベンチャー数" unit="社" color="oklch(0.65 0.18 160)" height={200} />
                </CardContent>
              </Card>
            </div>
          )}

          {/* Collapse button */}
          <button
            onClick={() => setShowMore(false)}
            className="w-full py-4 text-center text-sm text-muted-foreground hover:text-primary border-t border-border/40 transition-colors flex items-center justify-center gap-2"
          >
            詳細を閉じる
            <ChevronUp className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
