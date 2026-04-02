import type { University } from "@/data/universities";

/**
 * 偏差値計算
 * allValues: 対象グループの全数値
 * targetValue: 対象大学の値
 * 公式: ((x - 平均) / 標準偏差) * 10 + 50
 */
export function deviation(allValues: number[], targetValue: number): number {
  const vals = allValues.filter(Boolean);
  if (vals.length === 0) return 50;
  const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
  const std = Math.sqrt(vals.reduce((a, b) => a + (b - mean) ** 2, 0) / vals.length);
  return std > 0 ? ((targetValue - mean) / std) * 10 + 50 : 50;
}

/**
 * ランキング計算
 * universities: 対象大学配列
 * key: ランキング対象のキー
 * name: 対象大学名
 * 戻値: 1位から始まる順位
 */
export function rank(universities: University[], key: keyof University, name: string): number {
  const sorted = [...universities].sort((a, b) => (b[key] as number) - (a[key] as number));
  return sorted.findIndex((u) => u.name === name) + 1;
}

/**
 * 前年比計算
 * current: 当年の値
 * previous: 前年の値
 * 戻値: 前年比（%）。前年がない場合は null
 */
export function pctChange(current: number, previous: number): number | null {
  if (!previous) return null;
  return ((current - previous) / previous) * 100;
}
