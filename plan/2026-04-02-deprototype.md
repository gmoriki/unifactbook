# 脱プロトタイプ実装計画

> ステータス: **レビュー待ち**
> 作成: 2026-04-02
> 基盤: ダッシュボードデザインガイドブック（デジタル庁）+ DESIGN_SYSTEM.md + designプラグイン知見

---

## AI感の診断：なぜ「AIっぽい」のか

現状のUIには、LLM生成ダッシュボードの典型的パターンが複数あるLO:

| AI感の症状 | 現状の具体例 | 人間が作るUI |
|-----------|-------------|-------------|
| **豆粒フォント** | text-[10px]〜text-[13px]が全体の80% | 本文14px、ラベル12px、見出し20px以上。メリハリが大きい |
| **均質なカード** | 全セクションが同じCardコンポーネント | ヒーローセクション、フラットセクション、テーブルなど形が変わる |
| **アイコン過多** | すべてのカードタイトルにlucideアイコン | アイコンは要所のみ。テキストの力で伝える |
| **余白が窮屈** | p-3, gap-2.5 が主流 | p-5〜p-6, gap-4〜gap-6。呼吸できる |
| **色面がない** | 白とグレーのみ。平坦 | ヒーロー部分に薄い色面、セクション区切りに背景色変化 |
| **Prototypeバッジ** | ヘッダー右上に「Prototype」表示 | 存在しない |
| **ラテンフォント** | Geist Sans（日本語は系統なしフォールバック） | Noto Sans JP等の日本語専用フォント |
| **サイドバーの密度** | text-[13px], w-56, 詰まった構成 | w-60〜w-64, text-sm, ゆったり |

---

## 設計原則（Anti-AI Design）

1. **フォントサイズに落差をつける** — KPI数値は3xl(30px)、カードタイトルはbase(16px)、本文はsm(14px)、ラベルはxs(12px)。差が大きいほど人間的。
2. **余白は2段階上げる** — p-3→p-5, gap-2.5→gap-4, space-y-4→space-y-6。
3. **アイコンは引き算** — カードタイトルからアイコンを原則削除。KPIカードのみ残す。
4. **カードの形を変える** — ヒーロー＝背景色面、KPI＝枠なし、チャート＝Card、テーブル＝フラット。
5. **Noto Sans JP** — 日本語の美しさと可読性の両立。ウェイト400/500/700。
6. **レスポンシブ必須** — モバイルファーストでスタック、md以上でグリッド。
7. **デジタル庁ガイドブック準拠** — 左上=最重要指標、不要装飾排除、グラフ色5色以内。

---

## Phase A: クリティカルバグ修正（最優先）

### A-1. CommandDialog修正（検索エラー解消）
- **ファイル**: `src/components/ui/command.tsx`
- **問題**: `CommandDialog`内で`<Command>`ラッパーが欠落。cmdk の `CommandPrimitive.Input` / `CommandPrimitive.List` が親の `CommandPrimitive` なしで描画されてクラッシュ。
- **修正**: `<DialogContent>` の直下に `<Command className="...">` で `{children}` を囲む

### A-2. サイドバー「大学プロファイル」リンク修正
- **ファイル**: `src/components/layout/sidebar.tsx`
- **問題**: `<Link href="#">` + `onClick` + `e.preventDefault()` の組み合わせがNext.jsのLinkで不安定
- **修正**: NAV描画時、`href === "#"` の場合は `<Link>` ではなく `<button>` をレンダリング

### A-3. モバイルナビゲーション実装
- **ファイル**: `src/components/layout/header.tsx`, `src/components/layout/sidebar.tsx`
- **問題**: ハンバーガーボタンにonClickなし。モバイルではサイドバーが完全に非表示。
- **修正**:
  - sidebar.tsx に `MobileSidebar` コンポーネントを追加（Sheet/Drawer使用）
  - header.tsx のMenuボタンにトグル状態を接続
  - Dashboard layoutでMobileSidebarを配置

---

## Phase B: Noto Sans JP導入

### B-1. フォント差し替え
- **ファイル**: `src/app/layout.tsx`
- `Geist` / `Geist_Mono` → `Noto_Sans_JP` (`next/font/google`)
- ウェイト: 400, 500, 700
- CSS変数: `--font-noto-sans-jp`

### B-2. CSS変数更新
- **ファイル**: `src/app/globals.css`
- `--font-sans: var(--font-noto-sans-jp);`
- `html { font-feature-settings: "palt"; }` で日本語プロポーショナル詰め

---

## Phase C: タイポグラフィ・余白リスケール（全ページ横断）

### 新タイポグラフィスケール

| 要素 | 旧 | 新 | 理由 |
|------|-----|-----|------|
| ページタイトル | text-xl (20px) | text-2xl (24px) | 見出しの存在感 |
| カードタイトル | text-[13px] | text-base (16px) | 読みやすさ |
| KPI数値 | text-xl (20px) | text-3xl (30px) | 一目で目に入る |
| KPIラベル | text-[10px] | text-xs (12px) | 最低限の可読性 |
| KPI単位 | text-[10px] | text-xs (12px) | 同上 |
| 補足テキスト | text-[11px] | text-sm (14px) | 本文として読める |
| テーブルヘッダ | text-[10px] | text-xs (12px) | スクショ時の可読性 |
| テーブルボディ | text-[12px] | text-sm (14px) | 同上 |
| バッジ | text-[9px]〜text-[10px] | text-[11px] | 潰れない |
| サイドバーNAV | text-[13px] | text-sm (14px) | ゆとり |
| サイドバーブランド | text-[13px] | text-base (16px) | ブランド感 |
| サイドバー補助 | text-[10px] | text-xs (12px) | 同上 |
| インサイト文 | text-[11px] | text-sm (14px) | 読んでもらう文章 |

### 新スペーシングスケール

| 要素 | 旧 | 新 |
|------|-----|-----|
| カード内パディング | p-3 / p-3.5 | p-4 / p-5 |
| カードヘッダ | pt-3 pb-1 px-4 | pt-4 pb-2 px-5 |
| カードコンテンツ | px-3 pb-3 | px-5 pb-4 |
| KPIグリッド間 | gap-2.5 | gap-3 md:gap-4 |
| チャートグリッド間 | gap-4 | gap-5 lg:gap-6 |
| セクション間 | space-y-4 | space-y-5 lg:space-y-6 |
| サイドバー幅 | w-56 (224px) | w-60 (240px) |
| サイドバーNAVパディング | px-3 py-2 | px-4 py-2.5 |
| ページ余白 | p-4 lg:p-6 | p-4 md:p-6 lg:p-8 |

### 対象ファイル（全8ファイル）

1. `src/app/(dashboard)/page.tsx` — KpiCard、ランキングテーブル、インサイト、全セクション
2. `src/app/(dashboard)/ranking/page.tsx` — テーブル、フィルタ、ヘッダ
3. `src/components/university/profile-view.tsx` — 偏差値バー、指標リスト、トレンド
4. `src/app/(dashboard)/compare/page.tsx` — 比較テーブル、選択UI
5. `src/components/layout/sidebar.tsx` — 全ナビ、検索、フッタ
6. `src/components/layout/header.tsx` — 検索バー、ブランド
7. `src/app/(dashboard)/layout.tsx` — 全体余白
8. `src/components/search/university-search.tsx` — 検索ダイアログ

---

## Phase D: Anti-AI デザイン改善

### D-1. KpiCardの脱カード化
- 現状: 全KPIが同じCardコンポーネントで均質
- 改修: Cardの枠を外し、divider (border-r) で区切るフラットデザイン。マイ大学モードの1枚目だけ背景色面を使う
- KPI数値をtext-3xlに拡大し、数字の存在感を出す

### D-2. カードタイトルからアイコン削除
- 現状: 全カードタイトルに `<Icon className="w-3.5 h-3.5">`
- 改修: チャートカードのタイトルからアイコンを原則削除。テキストのみ。
- 例外: KPIカードのアイコンは残す（数値の種別識別用）

### D-3. ヒーローセクション
- マイ大学モード: ヘッダー部分に薄い青色面の背景（bg-primary/[0.03]〜[0.05]）+ 大学名を大きく表示
- 全体モード: 薄いグラデーション背景 + タイトル

### D-4. ヘッダー「Prototype」バッジ削除
- `header.tsx` の「Prototype」バッジ削除

### D-5. セクション間の視覚リズム
- チャートセクション間にsubtle dividerまたは背景色変化を入れる
- 「詳細分析を表示」ボタンのデザインを改善（現状は枠線ボタンで弱い→テキストリンク風に）

---

## Phase E: レスポンシブ設計

### E-1. KPIグリッド
- `grid-cols-2 sm:grid-cols-3 lg:grid-cols-5`（現状: grid-cols-3 md:grid-cols-5）

### E-2. チャートグリッド
- `grid-cols-1 lg:grid-cols-2`（既存）は維持
- md以下でレーダーチャートを非表示 → `hidden md:block`

### E-3. テーブル
- `overflow-x-auto` でモバイルでも横スクロール可能に

### E-4. サイドバー
- モバイル: Sheet/Drawerベースのオフキャンバスメニュー
- ヘッダーのハンバーガーメニューで開閉

---

## Phase F: DESIGN_SYSTEM.md更新 + 最終検証

### F-1. DESIGN_SYSTEM.mdのタイポグラフィ・スペーシングセクションを新スケールで更新
### F-2. TypeScript検証（tsc --noEmit）
### F-3. 全ページの整合性確認

---

## 実行順序

```
A (バグ修正) → B (フォント) → C+D 並列 (リスケール + Anti-AIデザイン) → E (レスポンシブ) → F (検証)
```

A/Bは前提条件。C/Dは並列実行可能。Eはレイアウト変更後に微調整。Fで締め。
