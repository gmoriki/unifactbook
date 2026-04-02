"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Search, Star, ArrowRight, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { UNIVERSITIES } from "@/data/universities";
import { useMyUniversity } from "@/context/my-university";

const TYPE_BADGE: Record<string, string> = {
  "国立": "bg-badge-kokuritsu-bg text-badge-kokuritsu-text border border-badge-kokuritsu-border",
  "公立": "bg-badge-kouritsu-bg text-badge-kouritsu-text border border-badge-kouritsu-border",
  "私立": "bg-badge-shiritsu-bg text-badge-shiritsu-text border border-badge-shiritsu-border",
};

export default function UniversityIndexPage() {
  const router = useRouter();
  const { myUniv, setMyUnivByName } = useMyUniversity();
  const [q, setQ] = useState("");

  const matches = useMemo(() => {
    if (!q.trim()) return UNIVERSITIES.slice(0, 30);
    const lq = q.toLowerCase();
    return UNIVERSITIES.filter(
      (u) =>
        u.name.toLowerCase().includes(lq) ||
        u.pref.includes(q) ||
        u.area.includes(q)
    ).slice(0, 30);
  }, [q]);

  const handleSelect = (name: string) => {
    setMyUnivByName(name);
    router.push(`/university/${encodeURIComponent(name)}`);
  };

  return (
    <div className="max-w-3xl mx-auto py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 mb-3">
          <Star className="w-5 h-5 text-primary" />
          <h1 className="text-2xl font-bold tracking-tight">マイ大学を設定</h1>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-lg mx-auto">
          注目したい大学を選択してください。ダッシュボード全体がその大学の視点に
          最適化され、順位・偏差値・同規模比較が一目で確認できるようになります。
        </p>
      </div>

      {/* Current selection */}
      {myUniv && (
        <div className="mb-6 p-4 rounded-xl border border-primary/20 bg-primary/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Check className="w-4 h-4 text-primary" />
              <div>
                <p className="text-xs text-primary font-medium">現在のマイ大学</p>
                <p className="text-sm font-bold">{myUniv.name}</p>
              </div>
            </div>
            <button
              onClick={() => router.push(`/university/${encodeURIComponent(myUniv.name)}`)}
              className="text-xs text-primary font-medium hover:underline"
            >
              プロフィールを見る →
            </button>
          </div>
        </div>
      )}

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="大学名・都道府県・地方で検索…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          autoFocus
          className="w-full pl-11 pr-4 py-3 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
        />
      </div>

      {/* University grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {matches.map((u) => {
          const isSelected = myUniv?.name === u.name;
          return (
            <button
              key={u.name}
              onClick={() => handleSelect(u.name)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-left group transition-all ${
                isSelected
                  ? "border-primary/30 bg-primary/5"
                  : "border-border/60 bg-card hover:border-primary/30 hover:bg-muted/50"
              }`}
            >
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium truncate ${isSelected ? "text-primary" : "group-hover:text-primary"}`}>
                  {u.name}
                </p>
                <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-1">
                  <Badge variant="secondary" className={`text-xs px-1.5 py-0 ${TYPE_BADGE[u.type]}`}>
                    {u.type}
                  </Badge>
                  {u.pref}
                </p>
              </div>
              {isSelected ? (
                <Check className="w-4 h-4 text-primary shrink-0" />
              ) : (
                <ArrowRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {matches.length === 0 && (
        <p className="text-center text-sm text-muted-foreground py-12">
          該当する大学が見つかりません
        </p>
      )}
    </div>
  );
}
