# UniFactBook 再実装計画書

作成日: 2026-04-02
ステータス: **レビュー待ち**

---

## 目標

「大学職員が実際に使いたくなる」プロダクション品質のダッシュボードに仕上げる。
場当たり的なパッチではなく、構造から直す。

---

## アプローチ: 3つの選択肢

### A案: 部分リファクタ（推奨）
既存コードを活かしつつ、構造的な問題を修正。2-3時間。

- page.tsxの分割（693行→4-5ファイル）
- 共通ユーティリティの統合
- CSS変数への統一
- localStorage永続化
- フォントサイズ・色の体系化

### B案: フルリビルド
ゼロからページ構成を再設計。6-8時間。

- 新しいページ構成（LP→ダッシュボード→詳細）
- コンポーネントライブラリの整理
- データ層の完全再設計

### C案: 現状維持+バグ修正のみ
動くところだけ直す。30分。

**→ A案を推奨。** B案は時間がかかりすぎ、C案はまた同じ問題が出る。

---

## 実行フェーズ

### Phase 1: 基盤修正（構造）

**1-1. page.tsxの分割**
- `src/app/(dashboard)/page.tsx`（693行）を以下に分割:
  - `src/components/dashboard/kpi-section.tsx` — KPIカード群
  - `src/components/dashboard/insights-section.tsx` — 注目ポイント
  - `src/components/dashboard/university-selector.tsx` — 大学選択UI
  - `src/app/(dashboard)/page.tsx` — レイアウトのみ（100行以下）

**1-2. 共通ユーティリティ統合**
- `src/lib/stats.ts` を新設:
  - `deviation()` — 偏差値計算（1箇所に統一）
  - `rank()` — ランキング計算
  - `pctChange()` — 前年比計算
- ranking/page.tsx, insights.ts, deviation-bar.tsx のローカル実装を削除

**1-3. MyUniversity永続化**
- `useState(null)` → `useState` + `useEffect` + `localStorage`
- SSR hydration mismatch対策: `useEffect`で初回マウント時に読み込み
- URLにもマイ大学名をクエリパラメータで反映（ブックマーク対応）

### Phase 2: デザインシステム統一

**2-1. CSS変数の徹底活用**
- `text-[oklch(0.50_0.18_264)]` → `text-primary` に全置換（50箇所以上）
- `bg-[oklch(0.50_0.18_264)]/10` → `bg-primary/10` に全置換
- 新しいセマンティック変数追加:
  - `--success: oklch(0.65 0.18 160)` — ポジティブ指標
  - `--warning: oklch(0.70 0.16 55)` — 注意
  - `--info: oklch(0.55 0.20 264)` — 情報

**2-2. フォントスケール統一**
- 最小: `text-xs`（12px）— 補足情報のみ
- 本文: `text-sm`（14px）— テーブルセル、説明文
- 見出し: `text-base`（16px）— カードタイトル
- ページタイトル: `text-xl`（20px）
- `text-[10px]`, `text-[11px]`, `text-[12px]` を全て排除

**2-3. 余白の体系化**
- カード内: `p-4`（外側）、`px-5 py-4`（内側コンテンツ）
- セクション間: `space-y-6`
- カード間: `gap-4`（小）、`gap-6`（大）

### Phase 3: UX改善

**3-1. 初回訪問フロー**
- ダッシュボード初回表示時 → 大学選択UIを全画面で表示
- 検索 + 人気大学リスト（東大、京大、阪大…）
- 選択後 → パーソナライズされたダッシュボードに遷移
- 「選択せずに全体概況を見る」オプションも残す

**3-2. 「大学プロファイル」のナビ改善**
- マイ大学未設定時: サイドバーに「大学を選ぶ」テキスト → クリックで検索モーダル
- マイ大学設定済み: 「マイ大学」→ 直接プロファイルに遷移
- プロファイル閲覧時にマイ大学を自動セット（現在実装済み）

**3-3. モバイル検索対応**
- 現在ヘッダー検索が `hidden lg:block` → モバイルで検索不可
- モバイルヘッダーにも検索ボタン追加

### Phase 4: バグ修正

**4-1. output: "export" との整合性**
- 動的ルートは全て `generateStaticParams` でカバー
- 新ページ追加時のチェックリスト作成
- /university/page.tsx は作らない（[slug]と競合する）

**4-2. ESLintエラー修正**
- university-search.tsx: useEffect内のsetState修正
- profile-view.tsx: `as any` を適切な型に

**4-3. 未使用インポート清掃**
- 7件の未使用インポートを削除

---

## リスク

| リスク | 対策 |
|--------|------|
| page.tsx分割で既存の動作が壊れる | 分割前後でtscとスクリーンショット比較 |
| localStorage SSR hydration | useEffect遅延読み込みパターン |
| CSS変数置換の漏れ | grep で残存確認 |

---

## タスクリスト

### Phase 1: 基盤修正
- [ ] page.tsxからKpiCardとKPIセクションを分離
- [ ] page.tsxからInsightsセクションを分離
- [ ] page.tsxからUniversitySelectorを分離
- [ ] src/lib/stats.ts 作成（deviation, rank, pctChange統合）
- [ ] ranking/page.tsx のローカル偏差値計算を stats.ts に置換
- [ ] deviation-bar.tsx のローカル計算を stats.ts に置換
- [ ] insights.ts のdeviation関数をstats.tsからimport
- [ ] MyUniversityContext に localStorage 永続化追加

### Phase 2: デザインシステム統一
- [ ] oklch ハードコード値を text-primary/bg-primary 等に全置換
- [ ] text-[10px], text-[11px], text-[12px] を text-xs/text-sm に置換
- [ ] セマンティックカラー変数を globals.css に追加
- [ ] シャドウの階層化（shadow-none/sm/md）

### Phase 3: UX改善
- [ ] モバイルヘッダーに検索ボタン追加
- [ ] 大学選択フローの改善（初回訪問時）
- [ ] マイ大学未設定時のサイドバー表示改善

### Phase 4: バグ修正
- [ ] ESLintエラー2件修正
- [ ] 未使用インポート7件削除
- [ ] tsc + ESLint クリーン確認

### 検証
- [ ] 全ページのスクリーンショット取得・目視確認
- [ ] 検索機能の動作確認
- [ ] プロファイルリンクの動作確認
- [ ] モバイル表示の確認
