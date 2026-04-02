"use client";

import { useState, useMemo } from "react";
import { Search, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { UNIVERSITIES } from "@/data/universities";

export const TYPE_BADGE: Record<string, string> = {
  "国立": "bg-badge-kokuritsu-bg text-badge-kokuritsu-text border border-badge-kokuritsu-border",
  "公立": "bg-badge-kouritsu-bg text-badge-kouritsu-text border border-badge-kouritsu-border",
  "私立": "bg-badge-shiritsu-bg text-badge-shiritsu-text border border-badge-shiritsu-border",
};

interface Props {
  onSelect: (name: string) => void;
}

export function UniversitySelector({ onSelect }: Props) {
  const [q, setQ] = useState("");
  const matches = useMemo(() => {
    if (!q.trim()) return UNIVERSITIES.slice(0, 12);
    const lq = q.toLowerCase();
    return UNIVERSITIES.filter(
      (u) => u.name.toLowerCase().includes(lq) || u.pref.includes(q) || u.area.includes(q)
    ).slice(0, 20);
  }, [q]);

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      <div className="text-center space-y-2 mb-6">
        <h2 className="text-xl font-bold tracking-tight">あなたの大学を選択</h2>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-md mx-auto">
          ダッシュボード全体が貴学視点に最適化されます。
          順位・偏差値・同規模比較が一目でわかります。
        </p>
      </div>

      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="大学名・都道府県・地方で検索…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[400px] overflow-auto">
        {matches.map((u) => (
          <button
            key={u.name}
            onClick={() => onSelect(u.name)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg border border-border/60 bg-card hover:bg-accent/50 hover:border-primary/30 transition-all text-left group"
          >
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate group-hover:text-primary">{u.name}</p>
              <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                <Badge variant="secondary" className={`text-xs px-1 py-0 ${TYPE_BADGE[u.type]}`}>{u.type}</Badge>
                {u.pref}
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        ))}
      </div>

      <button
        onClick={() => onSelect("")}
        className="mt-4 w-full text-center text-xs text-muted-foreground hover:text-foreground transition-colors py-2"
      >
        選択せずに全体概況を見る →
      </button>
    </div>
  );
}
