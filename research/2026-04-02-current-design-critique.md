# 大学ファクトブック Dashboard デザイン批評
**日付:** 2026-04-02
**対象:** localhost:3002 ダッシュボード（全体概況・マイ大学表示モード）

---

## 概要：問題の本質

現在のダッシュボードは「正しく機能しているが、デザインとしては機能していない」状態。ユーザーの指摘である「スカスカ」「AI感」「デザインセンス皆無」は的確で、システムの根本的な問題から生じている：

1. **デザインシステムの不在** - トークン定義は存在するが、具体的な設計原理や美的判断が欠落
2. **タイポグラフィーと階層の崩壊** - テキストサイズが単調、視覚的な重点が不明確
3. **色彩の無機質さ** - OKLch値で計算された「正確だが冷たい」色が、感情的な説得力を失っている
4. **空間配分の貧困** - 余白が機械的で、視覚的なリズムやストレスの緩和がない
5. **コンポーネントの汎用性 vs 個性** - どの要素も似たスタイルで、情報の優先順位が見えない

---

## 1. 色彩システムの問題

### 1.1 定義されている色

**globals.css (ライト mode)**
```
Primary:          oklch(0.50 0.18 264)  # 深い紫紺 (L50)
Secondary:        oklch(0.955 0.015 264)  # ほぼ白い紫 (L95.5)
Accent:           oklch(0.94 0.03 264)  # 薄い紫 (L94)
Background:       oklch(0.985 0.002 260)  # ほぼ白 (L98.5)
Card:             oklch(1 0 0)  # 完全な白
Border:           oklch(0.92 0.008 260)  # グレー (L92)
Muted:            oklch(0.96 0.005 260)  # 薄いグレー (L96)
Muted-foreground: oklch(0.50 0.02 260)  # グレー文字 (L50)
```

**Chart Colors (chart-tokens.ts)**
```
Chart-1: oklch(0.55 0.20 264)  # Primary
Chart-2: oklch(0.60 0.18 160)  # 緑
Chart-3: oklch(0.70 0.16 55)   # 琥珀
Chart-4: oklch(0.60 0.22 25)   # 赤系
Chart-5: oklch(0.55 0.18 310)  # 紫
```

### 1.2 ビジュアル上の問題

#### 問題 1: 「色が少ない」という錯覚

- Primary・Accent・Secondary が同じ色相（264°）を占有
- 色相の多様性は Chart Colors に限定
- **結果:** モノクロームに見える。特にカード、入力欄、ボタンが全て同じ紫系で統一されるため、情報がぼやける

#### 問題 2: 彩度（Chroma）の設定が低すぎる

OKLch の Chroma（第2要素）が悪い例：
- `oklch(0.50 0.18 264)` Primary でも `0.18`
- 同じ明度の比較対象：デジタルUI標準は `0.20–0.25`

**ビジュアル効果:** Primary ボタンが「押せるボタン」に見えない。ボタンの凹凸感がない。

#### 問題 3: 背景から前景への区別が微妙

- Background `L98.5` vs Card `L100` → 差がほぼゼロ
- Card `L100` vs Border `L92` → 8単位の差は、人間の目には「あまり区別がつかない」レベル

**ビジュアル効果:** カードが背景から「浮き出ていない」。デプスが失われている。

#### 問題 4: グラフの色が「モノクロプリント」に見える理由

YoY Bar Chart の例：
```typescript
fill={d.value >= 0 ? PRIMARY : "oklch(0.60 0.22 25)"}
```

- Primary: `oklch(0.50 0.18 264)` (深い紫紺)
- Negative: `oklch(0.60 0.22 25)` (深い赤)

実際の表示：
- ポジティブとネガティブの棒が「黒に見える」くらい濃い
- Lightness が `0.50–0.60` では、白背景上で**濃すぎて無表情**
- 感情的な「上昇感」「下降感」が全く伝わらない

**改善案:** ポジティブを明るい青・グリーン（L70+）、ネガティブを明るい赤（L65+）に上げるべき。

---

## 2. タイポグラフィーと視覚階層の崩壊

### 2.1 現在のサイズ設定

**page.tsx より抽出：**

```
h2 (hero)       : text-2xl (1.5rem)
Card title      : text-sm (0.875rem)
Label (KPI)     : text-xs (0.75rem)
Subtext         : text-xs (0.75rem)
Body text       : text-sm (0.875rem)
UI text (button): text-sm (0.875rem)
Table data      : text-[12px] (0.75rem)
```

### 2.2 問題点

#### 問題 1: 中間サイズの欠落

- `text-2xl` (24px) → 急に `text-sm` (14px)
- **差: 10px、40% の低下**
- これは「ダッシュボード」としては致命的

**本来あるべき階層:**
```
Hero/Main title    : 28–32px
Section title      : 18–20px
Card title         : 14–16px
Body text          : 13–14px
Labels             : 12px
```

**現状:** Section title と Card title が同じサイズ(`text-sm`)

#### 問題 2: Font Weight が限定的

- Bold (`font-bold`) と Medium (`font-medium`) だけ
- SemiBold（`font-semibold`) も使用されているが、一貫性がない

**結果:** 「どこが本当に重要か」が瞬間的に判断できない

#### 問題 3: Line Height が設定されていない

```typescript
h2 className="text-2xl font-bold tracking-tight"
```

- `tracking-tight` は文字間隔のこと
- Line Height は明示的に設定されていない
- Tailwind のデフォルト（`line-height: 1.5`）が適用される
- **2行以上のテキストが息苦しい見た目になる**

**KPI Card の例:**
```
<p className="text-xs font-medium text-muted-foreground tracking-wide">{label}</p>
```
- `tracking-wide` ← 文字間隔を広げている
- しかし行の高さは管理されていない = 「詰まった感じ」

---

## 3. レイアウトと空間配分の問題

### 3.1 KPI Card (`kpi-card.tsx`)

```tsx
<div className={`relative ${accent ? "pl-4 border-l-2 border-l-primary" : "pl-4 border-l border-l-border/60"}`}>
  <p className="text-xs font-medium text-muted-foreground tracking-wide">{label}</p>
  <p className="text-3xl font-bold leading-tight mt-1 tabular-nums">
    {value}
    <span className="text-xs font-normal text-muted-foreground ml-1">{unit}</span>
  </p>
  <div className="flex items-center gap-2 mt-1.5">
    {change ...}
    {rank ...}
  </div>
  {subtext ...}
</div>
```

**問題:**

1. **背景がない**
   - カード全体が「text only」
   - 左線（`pl-4 border-l`）で唯一の装飾
   - → 密度感のない「スカスカ」な見た目

2. **パディングが不十分**
   - `pl-4` だけ。上下左右のバランスがない
   - `mt-1`、`mt-1.5` は単位が小さすぎる

3. **背景色がない場合、視覚的な「カード感」がない**
   - 比較: Apple.com の KPI は半透明背景 + ボーダー
   - 比較: Stripe Dashboard は微妙なグラデーション背景

### 3.2 全体レイアウト (page.tsx)

```tsx
<div className="space-y-5 max-w-7xl mx-auto">
  {/* HERO */}
  <div className="rounded-xl bg-gradient-to-br from-primary/[0.03] to-transparent px-5 py-5 -mx-1">

    {/* KPI ROW */}
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mt-5">
```

**問題:**

1. **グリッドの gap が小さい**
   - `gap-4` (16px) では、5 列での圧迫感がある
   - **lg では 1440px / 5 = 288px 幅、gap-4 で詰まる**

2. **Hero section の背景**
   - `from-primary/[0.03]` = `oklch(0.50 0.18 264 / 3%)`
   - 背景が**ほぼ見えない**。3% の透明度は「装飾的」なだけ
   - グラデーションの終点 `to-transparent` も効果なし

3. **mt-5 (20px) では上下の関係性が弱い**
   - HeroSection とKPI の間隔が曖昧
   - デザイン教科書的には 32–40px が期待値

### 3.3 CTA Card （"注目したい大学を選択"）

```tsx
<Card className="mt-5 bg-gradient-to-br from-primary/5 via-primary/2 to-transparent border border-primary/20 shadow-sm">
  <CardContent className="pt-6 pb-5 px-5">
    <div className="flex items-start justify-between gap-5">
      <div>
        <h3 className="font-semibold text-base text-foreground mb-2">注目したい大学を選択</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          特定の大学を選ぶと、...
        </p>
      </div>
      <button className="...text-white bg-primary...">
        大学を選択
      </button>
    </div>
  </CardContent>
</Card>
```

**問題（なぜ「AI感」があるのか）：**

1. **背景グラデーションが単調**
   - `from-primary/5` (5% 透明) → `to-transparent`
   - 「背景つけました感」があるだけで、視覚的インパクトがない

2. **テキスト量が多すぎる相対で、ボタンが小さく見える**
   - ボタンが長いテキストに圧倒されている
   - レイアウトとしては「説明が長い割に視覚的な訴求がない」

3. **Border の色が弱い**
   - `border-primary/20` = 20% 透明 Primary
   - 視覚的にはほぼ見えないボーダー

4. **"マイ大学を選択" で既に見た同じ機能**
   - ページの上部でボタンが既にある
   - この CTA Card は「わざわざ重複させた感」がある = AI が「ユーザー導線を意識的に設計していない」ように見える

---

## 4. 横棒グラフ（地方別・AreaHBarChart）の問題

```tsx
<Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={20}>
  {data.map((_, i) => (
    <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
  ))}
</Bar>
```

### 4.1 色の周期的な適用

CHART_COLORS が 5 色なので、6 個目のバーは 1 番目の色（Primary）に戻る。

**問題:**

1. **色が「黒っぽい」**
   - CHART_COLORS[0] = Primary = `oklch(0.50 0.18 264)` (濃い紫紺)
   - CHART_COLORS[1] = `oklch(0.60 0.18 160)` (濃い緑)
   - これらが背景 `oklch(0.985 0.002 260)` で見ると、**黒く見える**

2. **色が無表情**
   - 5 色が全て同じ「濃さレベル」(Lightness 0.50–0.70)
   - データの大小関係が色からは読み取りにくい
   - 比較: Tableau では同一メトリックのバーは**濃度で大小を示す**

3. **データの地域差が、色の多様性で埋もれている**
   - データが「東京」「近畿」「東北」など地域的意味がある
   - しかし、色はただ周期的に割り当てられているだけ
   - → データの意味が表現されていない

### 4.2 改善すべき点

- 単一カラーの濃淡で表現（地域は異なる行なので、色で区別する必要なし）
- または、地域グループごとに色分け（e.g., 関東は青系、近畿は赤系）
- barSize={20} も小さすぎる → ダッシュボードでは30–40が標準

---

## 5. チャートカラーの「AI感」について

### 5.1 現状のパレット

```javascript
CHART_PALETTE = [
  "primary",                    // oklch(0.50 0.18 264)
  "oklch(0.60 0.18 160)",      // 緑
  "oklch(0.70 0.16 55)",       // 琥珀
  "oklch(0.60 0.22 25)",       // 赤
  "oklch(0.55 0.18 310)",      // 紫
]
```

### 5.2 なぜ「AI感」があるのか

1. **OKLch 値が「計算的」に見える**
   - 色相（H）が等間隔でない（264, 160, 55, 25, 310）
   - これは「色環を均等に配置」したものではなく、「技術的に正確な色」
   - 人間が「美しい」と感じる色選びではなく、「数学的に正確」な色

2. **彩度（C）が一貫性がない**
   - 0.18, 0.18, 0.16, 0.22, 0.18
   - バラバラ = AI が「統一的な規則」を理解していない

3. **色相が色環上で「調和」していない**
   - 264° (紫紺) → 160° (緑) → 55° (黄) → 25° (赤) → 310° (紫)
   - **色環上で見ると、フリマ出品のような「統一感のない並び」**
   - プロのデザインは、色環上の配置で「対比」「調和」を意識する

4. **Lightness が低すぎる**
   - すべてが 0.50–0.70 の暗い範囲
   - 「濃い色ばかり」= 「プリントされたモノクロ」のような見た目

### 5.3 本来あるべき色体系

プロ設計では以下のいずれか：

**パターン 1: 分割補色（Triadic）**
- 色相が 120° 間隔
- 例: 264° (紫紺), 24° (赤), 144° (緑)
- → バランスの取れた色感

**パターン 2: 類似色（Analogous）**
- 色相が 30° 間隔
- 例: 240° (紫), 270° (紫紺), 300° (ピンク)
- → 統一感のある色感

**現状:** どちらでもない。単なる「技術的に正確な色の羅列」

---

## 6. Sidebar デザイン

### 6.1 色定義（globals.css）

```css
--sidebar: oklch(0.98 0.005 264);
--sidebar-foreground: oklch(0.18 0.02 260);
--sidebar-primary: oklch(0.50 0.18 264);
--sidebar-border: oklch(1 0 0 / 10%);
```

### 6.2 問題

1. **Sidebar が背景と区別がつかない**
   - Sidebar: `oklch(0.98 0.005 264)` (L98)
   - Background: `oklch(0.985 0.002 260)` (L98.5)
   - **差: 0.5単位。見えない。**

2. **Sidebar を占有する理由が不明確**
   - 現在のダッシュボードに「サイドメニュー」的なコンテンツが見当たらない
   - または、見えない sidebar が width を占有している
   - → レイアウト効率が落ちている可能性

---

## 7. University Selector (`university-selector.tsx`)

### 7.1 レイアウト

```tsx
<div className="max-w-2xl mx-auto py-10 px-4">
  <h2 className="text-xl font-bold">あなたの大学を選択</h2>
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-[400px] overflow-auto">
    {matches.map((u) => (
      <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg ...">
```

### 7.2 問題

1. **Button のパディングが小さい**
   - `px-3 py-2.5` (12px × 10px) は、クリックターゲットとしては小さい
   - ダッシュボード的には `px-4 py-3` 以上が標準

2. **ホバー状態が地味**
   - `hover:bg-accent/50 hover:border-[primary]/30`
   - Accent/50 は完全に見えないレベルの透明度

3. **選択画面全体が「白」**
   - 背景が `bg-background` (L98.5 の白)
   - どこまでが「選択エリア」で、どこが「背景」か曖昧

---

## 8. デザインシステムの根本的欠陥

### 8.1 「トークンはあるが、ガイドラインがない」

- colors: 定義されている
- typography: サイズ、weight のみ
- spacing: Tailwind のデフォルト
- elevation/shadow: `shadow-sm` のみ
- radius: `--radius: 0.75rem` のみ

**欠落しているもの：**
- テキストの leading/line-height テーブル
- 各コンポーネントのパディング規則
- ホバー/アクティブ/フォーカス状態の定義
- 色のコントラスト WCAG 検証
- ダークモード全体のレビュー

### 8.2 Hardcoded 値の乱用

```typescript
// page.tsx
className="text-xs text-primary bg-primary/8 hover:bg-primary/15 px-2.5 py-1.5"

// yoy-bar.tsx
fill={d.value >= 0 ? PRIMARY : "oklch(0.60 0.22 25)"}

// kpi-card.tsx
className="border-l-2 border-l-primary"
```

**問題:** デザインシステムを無視した inline 値が散在している。これが「AI感」の主要因。

---

## 9. Dark Mode の問題

```css
.dark {
  --primary: oklch(0.922 0 0);        /* ほぼ白 */
  --chart-1: oklch(0.87 0 0);
  --chart-2: oklch(0.556 0 0);
  --chart-3: oklch(0.439 0 0);
  --chart-4: oklch(0.371 0 0);
  --chart-5: oklch(0.269 0 0);
}
```

**問題:**

1. **Dark mode の彩度が 0**
   - `oklch(..., 0, ...)` = 完全なグレースケール
   - 色の意味が完全に失われる

2. **コントラストが不均一**
   - Dark mode で `oklch(0.922 0 0)` (ほぼ白) を使うと、背景 `oklch(0.145 0 0)` との対比は 77.7:1
   - 過度に高い

3. **チャート色が区別できない**
   - 0.87, 0.556, 0.439, 0.371, 0.269 は、ディスプレイでは「グレーの段階」
   - 「5 色」ではなく「5 段階のグレー」

---

## 10. まとめ：再設計の方向性

### 10.1 直近で改善すべき点

**優先度 HIGH：**
1. KPI Card に背景色・パディング・ボーダーラディウスを追加
2. CTA Card の重複をデザイン上削除
3. チャート色の彩度を上げ、lightness を 65+ に設定
4. Hero section の gradient を視認可能に（from-primary/10 以上）
5. Border/Accent 色の明度差を拡大

**優先度 MEDIUM：**
6. タイポグラフィー階層を再設計（8 サイズ体系に）
7. Sidebar の存在理由を再考
8. 横棒グラフを単色で統一
9. Button パディング・ホバー状態の統一

**優先度 LOW（しかし重要）：**
10. Dark mode の色を完全に再設計
11. デザインシステム文書の作成
12. コンポーネントの visual regression テスト

### 10.2 「デザインセンス皆無」の原因は「技術的正確性 > 人間的美しさ」

OKLch 色の使用は「技術的には正しい」が、「人間が美しいと感じる色」ではない。
再設計では、以下を優先すべき：

1. **色環上の調和を視覚的に検証**
2. **余白の「意図」を明確にする**（情報分離、呼吸感、強調）
3. **タイポグラフィーで階層を圧倒的に明確に**
4. **テストユーザーに「どこに目が行くか」を問う**

---

## 結論

現在のダッシュボードは「機能的ダッシュボード」の段階で止まっている。

**UI（User Interface）** ← ここ（正しい）
- ボタンが押せる
- データが表示されている
- 選択・フィルタが機能する

**UX（User Experience）** ← ここが弱い
- 情報の優先順位が曖昧
- 視覚的な「美しさ」がない
- ユーザーの感情に訴えかけない

**Design（デザイン）** ← ここが欠落
- 統一的な美的原理がない
- ブランド感がない
- 「プロが設計した」という信頼感がない

改善には「トークンをもっと追加する」ではなく、「なぜこの色か、なぜこのサイズか」という**意図の言語化**と、その意図をコンポーネントに一貫性を持って適用することが必須。
