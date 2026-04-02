"use client";

import Link from "next/link";
import { Menu, Star } from "lucide-react";
import { UniversitySearch } from "@/components/search/university-search";
import { useMyUniversity } from "@/context/my-university";

export function Header({ onMenuClick }: { onMenuClick?: () => void }) {
  const { myUniv } = useMyUniversity();

  return (
    <header className="flex items-center justify-between h-14 px-4 lg:px-6 border-b border-border/40 bg-card">
      {/* Mobile brand + search */}
      <div className="flex items-center gap-3 lg:hidden">
        <button onClick={onMenuClick} className="p-2 rounded-md hover:bg-elevated">
          <Menu className="w-5 h-5 text-muted-foreground" />
        </button>
        <span className="text-sm font-bold tracking-tight">大学ファクトブックViewer</span>
      </div>

      {/* Desktop search */}
      <div className="hidden lg:block flex-1 max-w-md">
        <UniversitySearch variant="desktop" />
      </div>

      {/* Right side: マイ大学 indicator */}
      <div className="flex items-center gap-3">
        {/* Mobile search trigger */}
        <div className="lg:hidden">
          <UniversitySearch variant="mobile" />
        </div>

        {/* マイ大学 badge */}
        {myUniv ? (
          <Link
            href={`/university/${encodeURIComponent(myUniv.name)}`}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/8 hover:bg-primary/12 transition-colors"
          >
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span className="text-xs font-semibold text-primary">{myUniv.name}</span>
          </Link>
        ) : (
          <Link
            href="/university"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-elevated transition-colors"
          >
            <Star className="w-3.5 h-3.5" />
            大学を選ぶ
          </Link>
        )}
      </div>
    </header>
  );
}
