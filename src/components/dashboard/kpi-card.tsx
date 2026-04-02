"use client";

import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export interface KpiCardProps {
  label: string;
  value: number;
  unit: string;
  change: number | null;
  icon: React.ElementType;
  rank?: number;
  totalN?: number;
  accent?: boolean;
  subtext?: string;
}

export function KpiCard({
  label,
  value,
  unit,
  change,
  rank,
  totalN,
  accent,
  subtext,
}: KpiCardProps) {
  const isUp = change != null && change >= 0;
  return (
    <div className={`rounded-lg bg-card border p-5 ${accent ? "border-l-4 border-l-primary border-border" : "border-border"}`}>
      <p className="text-[0.8125rem] font-semibold text-foreground-muted leading-[1.5]">{label}</p>
      <p className="text-[1.75rem] font-bold leading-[1.3] mt-3 tabular-nums text-foreground">
        {typeof value === "number" && value % 1 !== 0 ? value.toFixed(1) : value.toLocaleString()}
        <span className="text-[0.875rem] font-normal text-foreground-muted ml-1.5">{unit}</span>
      </p>
      <div className="flex items-center gap-3 mt-3">
        {change != null && (
          <span className={`inline-flex items-center gap-0.5 text-xs font-semibold leading-[1.4] ${isUp ? "text-success" : "text-destructive"}`}>
            {isUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
            {isUp ? "+" : ""}{change.toFixed(1)}%
          </span>
        )}
        {rank != null && totalN != null && (
          <span className="text-xs text-foreground-subtle font-medium leading-[1.4]">
            {rank}/{totalN}位
          </span>
        )}
      </div>
      {subtext && (
        <p className="text-xs text-foreground-subtle mt-2 leading-[1.4]">{subtext}</p>
      )}
    </div>
  );
}
