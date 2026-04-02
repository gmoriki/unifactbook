// ═══════════════════════════════════
// Chart Design Tokens
// Single source of truth for all chart styling
// ═══════════════════════════════════

// Tooltip共通スタイル
export const TOOLTIP_STYLE = {
  borderRadius: 8,
  border: "1px solid oklch(0.90 0.006 260)",
  boxShadow: "0 4px 16px rgba(0,0,0,.06)",
  fontSize: 12,
  padding: "8px 12px",
  background: "white",
};

// GridLine共通スタイル
export const GRID_STYLE = {
  strokeDasharray: "3 3",
  stroke: "oklch(0.90 0.006 260)",
  strokeOpacity: 0.7,
};

// 軸共通スタイル
export const AXIS_TICK = {
  fontSize: 11,
  fill: "oklch(0.45 0.02 260)",
};

// 軸ラインスタイル
export const AXIS_LINE = {
  stroke: "oklch(0.88 0.005 260)",
};

// 高さプリセット
export const CHART_HEIGHT = { sm: 200, md: 260, lg: 320 } as const;

// プライマリカラー（oklch直指定 — SVG互換）
export const PRIMARY = "oklch(0.55 0.20 264)";

// oklch統一カラー（チャート用6色 — triadic harmony）
export const CHART_PALETTE = [
  "oklch(0.60 0.20 264)",  // Blue — primary metrics
  "oklch(0.65 0.18 150)",  // Green — success/growth
  "oklch(0.70 0.18 30)",   // Red — decline/loss
  "oklch(0.72 0.16 70)",   // Amber — warning/caution
  "oklch(0.62 0.16 200)",  // Cyan — information
  "oklch(0.58 0.16 300)",  // Purple — comparison/tertiary
];

// 設置区分色（oklch）
export const TYPE_PALETTE: Record<string, string> = {
  "国立": "oklch(0.55 0.20 264)",   // Blue
  "公立": "oklch(0.65 0.18 150)",   // Green
  "私立": "oklch(0.58 0.16 300)",   // Purple
};

// 偏差値カラー（高/中/低）
export const DEVIATION_COLORS = {
  high: "oklch(0.55 0.20 264)",      // Primary blue for ≥55
  mid: "oklch(0.45 0.02 260)",       // Muted gray for 45-55
  low: "oklch(0.58 0.24 30)",        // Destructive red for ≤45
};

// ネガティブ値カラー
export const NEGATIVE_COLOR = "oklch(0.58 0.24 30)";
