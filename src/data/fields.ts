import {
  FlaskConical,
  TrendingUp,
  BarChart3,
  FileText,
  Lightbulb,
  GraduationCap,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { University } from "./universities";

export interface MetricField {
  key: keyof University;
  label: string;
  unit: string;
  icon: LucideIcon;
}

export const FIELDS: MetricField[] = [
  { key: "jointCount", label: "共同研究件数", unit: "件", icon: FlaskConical },
  { key: "jointAmt", label: "共同研究受入額", unit: "億円", icon: TrendingUp },
  { key: "largeJoint", label: "大型共同研究", unit: "件", icon: BarChart3 },
  { key: "contractCount", label: "受託研究件数", unit: "件", icon: FileText },
  { key: "contractAmt", label: "受託研究受入額", unit: "億円", icon: TrendingUp },
  { key: "ventures", label: "ベンチャー数", unit: "社", icon: Lightbulb },
  { key: "patentApp", label: "特許出願件数", unit: "件", icon: FileText },
  { key: "patentLic", label: "特許実施件数", unit: "件", icon: FileText },
  { key: "kakenhi", label: "科研費", unit: "億円", icon: GraduationCap },
  { key: "ura", label: "URA数", unit: "人", icon: Users },
];

export function fmt(n: number | null | undefined): string {
  if (n == null) return "-";
  if (n >= 10000) return (n / 10000).toFixed(1) + "万";
  if (n >= 1000) return n.toLocaleString();
  if (typeof n === "number" && n % 1 !== 0) return n.toFixed(2);
  return String(n);
}
