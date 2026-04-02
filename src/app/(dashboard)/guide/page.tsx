"use client";

import Link from "next/link";
import { ExternalLink, BarChart3, Search, Star, GitCompare, ArrowRight } from "lucide-react";

export default function GuidePage() {
  return (
    <div className="max-w-3xl mx-auto space-y-10 pb-12">
      {/* Hero: Source & Credit — 最も目立つ位置 */}
      <section className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 via-background to-primary/3 p-8">
        <p className="text-sm font-medium text-primary tracking-wide mb-3">
          DATA SOURCE
        </p>
        <h1 className="text-2xl font-bold tracking-tight mb-2">
          経済産業省「大学ファクトブック」
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed mb-5">
          本ビューワーは、経済産業省が毎年公表する「大学ファクトブック」のデータを
          閲覧・比較するための<strong className="text-foreground">非公式ツール</strong>です。
          データの解釈・利用は利用者の責任で行ってください。
        </p>

        <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm mb-6">
          <div>
            <span className="text-muted-foreground">データ公開日</span>
            <p className="font-medium">2026年3月31日</p>
          </div>
          <div>
            <span className="text-muted-foreground">対象年度</span>
            <p className="font-medium">2023 – 2026</p>
          </div>
          <div>
            <span className="text-muted-foreground">収録大学</span>
            <p className="font-medium">789校</p>
          </div>
          <div>
            <span className="text-muted-foreground">作成</span>
            <p className="font-medium">gmoriki</p>
          </div>
        </div>

        <a
          href="https://www.meti.go.jp/policy/innovation_corp/daigaku_factbook.html"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          経済産業省 公式ページ
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </section>

      {/* ステップガイド */}
      <section>
        <h2 className="text-lg font-bold mb-6">使い方</h2>

        <div className="space-y-4">
          {/* Step 1 */}
          <StepCard
            num={1}
            title="ダッシュボードで全体をつかむ"
            href="/"
            icon={<BarChart3 className="w-5 h-5" />}
            preview={
              <div className="grid grid-cols-3 gap-2">
                <MiniKpi label="対象大学" value="789校" />
                <MiniKpi label="共同研究" value="9,104件" />
                <MiniKpi label="受入額" value="4億円" />
              </div>
            }
          >
            トップページに全大学の主要KPI（共同研究件数・受入額・ベンチャー数など）が
            まとまっています。まずここで産学連携の全体像をつかんでください。
          </StepCard>

          {/* Step 2 */}
          <StepCard
            num={2}
            title="マイ大学を設定する"
            href="/university"
            icon={<Star className="w-5 h-5" />}
            preview={
              <div className="flex items-center gap-3 rounded-lg border border-primary/30 bg-primary/5 px-4 py-3">
                <Star className="w-4 h-4 text-primary fill-primary/30" />
                <span className="text-sm font-medium">注目する大学を選択 →</span>
              </div>
            }
          >
            ダッシュボード上部の選択UIから大学を設定すると、
            <strong>全ページでその大学がハイライト表示</strong>されます。
            ランキングでの順位やKPIの偏差値が一目で確認できるようになります。
          </StepCard>

          {/* Step 3 */}
          <StepCard
            num={3}
            title="個別大学のプロフィールを見る"
            href="/university"
            icon={<Search className="w-5 h-5" />}
            preview={
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-full rounded bg-primary/60" />
                  <span className="text-[10px] text-muted-foreground shrink-0">偏差値 72</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-3/4 rounded bg-primary/40" />
                  <span className="text-[10px] text-muted-foreground shrink-0">偏差値 63</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-1/2 rounded bg-primary/25" />
                  <span className="text-[10px] text-muted-foreground shrink-0">偏差値 52</span>
                </div>
              </div>
            }
          >
            偏差値バー（全国基準・同設置区分基準）、経年トレンドチャート、
            レーダーチャートで大学の強み・弱みを多角的に分析できます。
            ページ上部のドロップダウンで他大学にも切り替えられます。
          </StepCard>

          {/* Step 4 */}
          <StepCard
            num={4}
            title="ランキングで順位を比較"
            href="/ranking"
            icon={<BarChart3 className="w-5 h-5" />}
            preview={
              <div className="space-y-1.5 text-xs">
                <div className="flex items-center gap-3">
                  <span className="w-5 text-right text-muted-foreground">1</span>
                  <span className="font-medium flex-1">東京大学</span>
                  <span className="tabular-nums">174.0億</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-5 text-right text-muted-foreground">2</span>
                  <span className="font-medium flex-1">大阪大学</span>
                  <span className="tabular-nums">108.1億</span>
                </div>
                <div className="flex items-center gap-3 text-primary font-medium">
                  <span className="w-5 text-right">★</span>
                  <span className="flex-1">マイ大学</span>
                  <span className="tabular-nums">XX.X億</span>
                </div>
              </div>
            }
          >
            指標ごとの全大学ランキングを表示。ドロップダウンで指標を切り替え、
            マイ大学設定時はその大学の行が強調されます。
            地域・設置区分でのフィルターも可能です。
          </StepCard>

          {/* Step 5 */}
          <StepCard
            num={5}
            title="大学比較で並べて分析"
            href="/compare"
            icon={<GitCompare className="w-5 h-5" />}
            preview={
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="rounded border border-border/50 p-2">
                  <p className="font-medium truncate">東京大学</p>
                  <p className="text-muted-foreground">国立</p>
                </div>
                <div className="rounded border border-border/50 p-2">
                  <p className="font-medium truncate">京都大学</p>
                  <p className="text-muted-foreground">国立</p>
                </div>
                <div className="rounded border-2 border-dashed border-muted-foreground/30 p-2 text-muted-foreground/50">
                  <p>+追加</p>
                  <p>&nbsp;</p>
                </div>
              </div>
            }
          >
            最大5校を選んで並列比較。全指標のテーブルとレーダーチャートで
            強み・弱みの違いが一目で分かります。同地域や同種別で絞ると効果的です。
          </StepCard>
        </div>
      </section>

      {/* 指標リファレンス */}
      <section>
        <h2 className="text-lg font-bold mb-2">指標リファレンス</h2>
        <p className="text-sm text-muted-foreground mb-4">
          出典: 文部科学省「大学等における産学連携等実施状況について」（産連調査）の
          調査結果をもとに経済産業省が作成した「大学ファクトブック2026」のデータを反映しています。
        </p>
        <div className="rounded-xl border border-border/40 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/30">
                <th className="text-left px-4 py-2.5 font-medium text-muted-foreground">指標名</th>
                <th className="text-left px-4 py-2.5 font-medium text-muted-foreground">単位</th>
                <th className="text-left px-4 py-2.5 font-medium text-muted-foreground">説明</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {METRICS.map((m) => (
                <tr key={m.name} className="hover:bg-muted/20 transition-colors">
                  <td className="px-4 py-2.5 font-medium whitespace-nowrap">{m.name}</td>
                  <td className="px-4 py-2.5 text-muted-foreground whitespace-nowrap">{m.unit}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{m.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 注記 */}
      <section className="rounded-xl border border-border/30 p-6 text-sm text-muted-foreground leading-relaxed space-y-2">
        <p>
          偏差値は全大学（または同設置区分内）の平均を50とした標準偏差スコアです。
          値が高いほど相対的に優れた成果を示しています。
        </p>
        <p>
          経年トレンドは上位200大学のみ対応しています。
          レーダーチャートは同設置区分内のパーセンタイル順位で描画されます。
        </p>
      </section>
    </div>
  );
}

/* ─── Sub-components ─── */

function StepCard({
  num,
  title,
  href,
  icon,
  preview,
  children,
}: {
  num: number;
  title: string;
  href: string;
  icon: React.ReactNode;
  preview: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="group rounded-xl border border-border/40 hover:border-border/70 bg-card transition-colors overflow-hidden">
      <div className="flex flex-col md:flex-row">
        {/* Left: mini preview */}
        <div className="md:w-64 shrink-0 bg-muted/20 border-b md:border-b-0 md:border-r border-border/30 p-5 flex items-center justify-center">
          <div className="w-full max-w-[200px]">{preview}</div>
        </div>

        {/* Right: content */}
        <div className="flex-1 p-5">
          <div className="flex items-center gap-3 mb-2">
            <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary text-primary-foreground text-xs font-bold">
              {num}
            </span>
            <span className="text-primary/70">{icon}</span>
            <h3 className="font-semibold text-base">{title}</h3>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed mb-3">
            {children}
          </p>

          <Link
            href={href}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
          >
            このページを開く
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function MiniKpi({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border/40 bg-card p-2.5 text-center">
      <p className="text-[10px] text-muted-foreground">{label}</p>
      <p className="text-sm font-bold tabular-nums mt-0.5">{value}</p>
    </div>
  );
}

const METRICS = [
  { name: "共同研究件数", unit: "件", desc: "民間企業との共同研究実施件数" },
  { name: "共同研究受入額", unit: "億円", desc: "民間企業からの共同研究費受入額の総額" },
  { name: "大型共同研究", unit: "件", desc: "民間企業との1,000万円以上の共同研究実施件数" },
  { name: "受託研究件数", unit: "件", desc: "民間企業からの受託研究実施件数" },
  { name: "受託研究受入額", unit: "億円", desc: "民間企業からの受託研究費受入額の総額" },
  { name: "ベンチャー数", unit: "社", desc: "現存する大学等発ベンチャー企業数" },
  { name: "特許出願件数", unit: "件", desc: "国内・外国への特許出願件数" },
  { name: "特許実施件数", unit: "件", desc: "特許権実施等件数（ライセンス供与等を含む）" },
  { name: "科研費", unit: "億円", desc: "科学研究費助成事業の外部資金調達額" },
  { name: "URA数", unit: "人", desc: "リサーチ・アドミニストレーターの配置人数" },
  { name: "クロスアポイントメント", unit: "人", desc: "複数機関間で雇用契約を結ぶ教職員数" },
];
