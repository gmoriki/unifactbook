"use client";

import { Card, CardContent } from "@/components/ui/card";
import { type Insight } from "@/lib/insights";

const INSIGHT_STYLES: Record<string, string> = {
  positive: "bg-success-light/60 border-success/30 text-success-foreground",
  neutral: "bg-muted/60 border-border text-foreground",
  negative: "bg-destructive-light/60 border-destructive/30 text-destructive-foreground",
};

interface Props {
  insights: Insight[];
}

export function InsightsSection({ insights }: Props) {
  if (insights.length === 0) return null;

  return (
    <Card className="border-primary/12 bg-gradient-to-r from-primary/2 to-transparent">
      <CardContent className="p-5">
        <div className="flex items-center gap-1.5 mb-3">
          <span className="text-xs font-semibold text-primary tracking-wide">注目ポイント</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {insights.slice(0, 3).map((ins, i) => (
            <div key={i} className={`px-4 py-3 rounded-lg border text-sm leading-relaxed ${INSIGHT_STYLES[ins.tone]}`}>
              {ins.text}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
