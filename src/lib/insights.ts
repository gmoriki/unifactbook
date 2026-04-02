import type { University } from "@/data/universities";
import { UNIVERSITIES } from "@/data/universities";
import { TRENDS, AGG_TRENDS } from "@/data/trends";
import { FIELDS } from "@/data/fields";
import { deviation, rank, pctChange } from "@/lib/stats";

export interface Insight {
  icon: "trophy" | "up" | "down" | "star" | "alert" | "target";
  text: string;
  tone: "positive" | "neutral" | "negative";
}

// ── Helpers ──

// ── Main generator ──

export function generateInsights(univ: University): Insight[] {
  const insights: Insight[] = [];
  const all = UNIVERSITIES;
  const sameType = all.filter((u) => u.type === univ.type);
  const sameArea = all.filter((u) => u.area === univ.area);
  const n = all.length;

  // 1. Overall rank by jointAmt
  const overallRank = rank(all, "jointAmt", univ.name);
  if (overallRank <= 10) {
    insights.push({
      icon: "trophy",
      text: `共同研究受入額は全国${n}大学中 第${overallRank}位。トップ10入りの実績。`,
      tone: "positive",
    });
  } else if (overallRank <= 30) {
    insights.push({
      icon: "star",
      text: `共同研究受入額は全国${n}大学中 第${overallRank}位（上位${((overallRank / n) * 100).toFixed(0)}%）。`,
      tone: "positive",
    });
  } else {
    insights.push({
      icon: "target",
      text: `共同研究受入額は全国${n}大学中 第${overallRank}位。上位${((overallRank / n) * 100).toFixed(0)}%に位置。`,
      tone: "neutral",
    });
  }

  // 2. Rank within type
  const typeRank = rank(sameType, "jointAmt", univ.name);
  const typeName = univ.type;
  insights.push({
    icon: typeRank <= 5 ? "trophy" : "target",
    text: `${typeName}大学${sameType.length}校中、受入額は第${typeRank}位。`,
    tone: typeRank <= 5 ? "positive" : "neutral",
  });

  // 3. Year-over-year trend (if TRENDS data exists)
  const trend = TRENDS[univ.name];
  if (trend && trend.length >= 2) {
    const latest = trend[trend.length - 1];
    const prev = trend[trend.length - 2];
    const amtChange = pctChange(latest.jointAmt, prev.jointAmt);
    if (amtChange != null) {
      if (amtChange > 5) {
        insights.push({
          icon: "up",
          text: `共同研究受入額が前年比 +${amtChange.toFixed(1)}% で成長。${latest.year}年度は${latest.jointAmt.toFixed(1)}億円。`,
          tone: "positive",
        });
      } else if (amtChange < -5) {
        insights.push({
          icon: "down",
          text: `共同研究受入額が前年比 ${amtChange.toFixed(1)}% で減少。${latest.year}年度は${latest.jointAmt.toFixed(1)}億円。`,
          tone: "negative",
        });
      } else {
        insights.push({
          icon: "target",
          text: `共同研究受入額は前年比 ${amtChange >= 0 ? "+" : ""}${amtChange.toFixed(1)}%。ほぼ横ばいで推移。`,
          tone: "neutral",
        });
      }
    }

    // Venture trend
    const vChange = pctChange(latest.ventures, prev.ventures);
    if (vChange != null && Math.abs(vChange) > 10) {
      insights.push({
        icon: vChange > 0 ? "up" : "down",
        text: `ベンチャー数は${prev.ventures}社→${latest.ventures}社（${vChange > 0 ? "+" : ""}${vChange.toFixed(0)}%）。`,
        tone: vChange > 0 ? "positive" : "negative",
      });
    }
  }

  // 4. Strength detection — find top metric
  const metricKeys: (keyof University)[] = [
    "jointCount", "jointAmt", "ventures", "patentApp", "kakenhi", "contractCount",
  ];
  let bestMetric: keyof University = "jointAmt";
  let bestRank = n + 1;
  for (const k of metricKeys) {
    const r = rank(all, k, univ.name);
    if (r < bestRank) {
      bestRank = r;
      bestMetric = k;
    }
  }
  const bestLabel = FIELDS.find((f) => f.key === bestMetric)?.label ?? String(bestMetric);
  if (bestRank <= 20 && bestMetric !== "jointAmt") {
    insights.push({
      icon: "star",
      text: `${bestLabel}では全国第${bestRank}位。この分野が貴学の強み。`,
      tone: "positive",
    });
  }

  // 5. Area context
  if (sameArea.length > 1) {
    const areaAmtRank = rank(sameArea, "jointAmt", univ.name);
    if (areaAmtRank === 1) {
      insights.push({
        icon: "trophy",
        text: `${univ.area}地方${sameArea.length}大学中、共同研究受入額は第1位。地域のリーダー的存在。`,
        tone: "positive",
      });
    } else if (areaAmtRank <= 3) {
      insights.push({
        icon: "star",
        text: `${univ.area}地方${sameArea.length}大学中、受入額は第${areaAmtRank}位。地域の主要プレーヤー。`,
        tone: "positive",
      });
    }
  }

  // 6. Deviation alert for ventures vs research scale
  const ventureValues = all.map((u) => u.ventures as number);
  const researcherValues = all.map((u) => u.researchers as number);
  const ventureDeviation = deviation(ventureValues, univ.ventures);
  const researcherDeviation = deviation(researcherValues, univ.researchers);
  if (researcherDeviation > 55 && ventureDeviation < 45) {
    insights.push({
      icon: "alert",
      text: `研究者数に対してベンチャー創出が少なめ。起業支援の強化が成長機会に。`,
      tone: "negative",
    });
  }

  return insights.slice(0, 6);
}

// ── Compute deviation scores for radar ──

export interface DeviationScores {
  jointAmt: number;
  jointCount: number;
  ventures: number;
  patentApp: number;
  kakenhi: number;
  contractCount: number;
}

export function computeDeviations(
  univ: University,
  peerGroup: University[]
): DeviationScores {
  const keys: (keyof University & keyof DeviationScores)[] = [
    "jointAmt", "jointCount", "ventures", "patentApp", "kakenhi", "contractCount",
  ];
  const scores = {} as DeviationScores;
  for (const k of keys) {
    const vals = peerGroup.map((u) => u[k] as number);
    scores[k] = deviation(vals, univ[k] as number);
  }
  return scores;
}

// ── Global insights generator ──

export function generateGlobalInsights(): Insight[] {
  const insights: Insight[] = [];
  const latest = AGG_TRENDS[AGG_TRENDS.length - 1];
  const prev = AGG_TRENDS[AGG_TRENDS.length - 2];

  if (latest && prev) {
    const amtChange = ((latest.totalJointAmt - prev.totalJointAmt) / prev.totalJointAmt) * 100;
    insights.push({
      icon: amtChange > 0 ? "up" : "down",
      text: `${latest.year}年度の共同研究受入額は全大学合計${latest.totalJointAmt.toLocaleString(undefined, { maximumFractionDigits: 0 })}億円（前年比${amtChange >= 0 ? "+" : ""}${amtChange.toFixed(1)}%）。`,
      tone: amtChange > 0 ? "positive" : "negative",
    });

    const ventureChange = ((latest.totalVentures - prev.totalVentures) / prev.totalVentures) * 100;
    insights.push({
      icon: ventureChange > 0 ? "up" : "down",
      text: `大学発ベンチャーは${latest.totalVentures.toLocaleString()}社。前年から${ventureChange >= 0 ? "+" : ""}${ventureChange.toFixed(1)}%。`,
      tone: ventureChange > 0 ? "positive" : "neutral",
    });
  }

  // Top university insight
  const topByAmt = [...UNIVERSITIES].sort((a, b) => b.jointAmt - a.jointAmt)[0];
  if (topByAmt && latest) {
    insights.push({
      icon: "trophy",
      text: `共同研究受入額トップは${topByAmt.name}（${topByAmt.jointAmt.toFixed(1)}億円）。全体の${((topByAmt.jointAmt / latest.totalJointAmt) * 100).toFixed(1)}%を占める。`,
      tone: "neutral",
    });
  }

  return insights.slice(0, 3);
}
