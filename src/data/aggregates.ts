// Auto-generated aggregated data from 大学ファクトブック 2023-2026
// ja: 億円 (converted from 千円), jc: 件数, v: ベンチャー数, cc: 受託研究件数, n: 大学数, r: 研究者数

export type AreaPoint = {
  jc: number;
  ja: number;  // 億円
  v: number;
  cc: number;
  n: number;
  r: number;
};

export type TypePoint = {
  jc: number;
  ja: number;  // 億円
  v: number;
  cc: number;
  n: number;
  r: number;
};

/** Area data for 2026 — ja in 億円 */
export const AREA_DATA: Record<string, AreaPoint> = {
  "北海道":   { jc: 1965,  ja: 32.8,  v: 196,  cc: 373,  n: 38,  r: 7105 },
  "東北":     { jc: 5456,  ja: 89.9,  v: 345,  cc: 283,  n: 53,  r: 11967 },
  "関東6県":  { jc: 4894,  ja: 65.8,  v: 459,  cc: 536,  n: 120, r: 24076 },
  "東京":     { jc: 14933, ja: 365.0, v: 2096, cc: 1980, n: 141, r: 75847 },
  "甲信越":   { jc: 2339,  ja: 22.6,  v: 73,   cc: 176,  n: 39,  r: 7239 },
  "北陸":     { jc: 1469,  ja: 22.0,  v: 54,   cc: 198,  n: 24,  r: 5282 },
  "東海":     { jc: 5302,  ja: 90.6,  v: 429,  cc: 449,  n: 84,  r: 18543 },
  "近畿":     { jc: 13189, ja: 252.1, v: 1426, cc: 1787, n: 141, r: 42949 },
  "中国":     { jc: 2941,  ja: 33.1,  v: 201,  cc: 427,  n: 52,  r: 11049 },
  "四国":     { jc: 1464,  ja: 10.1,  v: 36,   cc: 207,  n: 18,  r: 5023 },
  "九州・沖縄": { jc: 5152, ja: 69.4, v: 347,  cc: 1552, n: 79,  r: 15721 },
};

/** University type data for 2026 — ja in 億円 */
export const TYPE_DATA: Record<string, TypePoint> = {
  "国立": { jc: 44152, ja: 832.5, v: 3607, cc: 3370, n: 86,  r: 63694 },
  "公立": { jc: 3801,  ja: 40.7,  v: 231,  cc: 907,  n: 101, r: 23453 },
  "私立": { jc: 11151, ja: 180.2, v: 1824, cc: 3691, n: 602, r: 157654 },
};

/** Area names sorted by ja descending */
export const AREA_ORDER: string[] = [
  "東京", "近畿", "東海", "九州・沖縄", "東北",
  "関東6県", "中国", "北海道", "甲信越", "北陸", "四国",
];

export const YEARS: number[] = [2023, 2024, 2025, 2026];
