"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMyUniversity } from "@/context/my-university";

export function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const { myUniv } = useMyUniversity();

  useEffect(() => { onClose(); }, [pathname, onClose]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    if (open) document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onClose]);

  if (!open) return null;

  const NAV = [
    { href: "/", label: "ダッシュボード" },
    { href: "/ranking", label: "ランキング" },
    { href: "/university", label: myUniv ? "マイ大学" : "大学を選ぶ" },
    { href: "/compare", label: "大学比較" },
  ];

  const guideActive = pathname === "/guide";

  return (
    <>
      <div className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm" onClick={onClose} />
      <div className="fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border/40 shadow-xl flex flex-col animate-in slide-in-from-left duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border/30">
          <div>
            <h1 className="text-base font-bold tracking-tight">大学ファクトブックViewer</h1>
            <a href="https://gmoriki.com" target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground/70 hover:text-primary transition-colors">by gmoriki</a>
          </div>
          <button onClick={onClose} className="p-2 rounded-md hover:bg-sidebar-hover">
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        {/* Guide — prominent */}
        <div className="px-3 pt-4 pb-2">
          <Link
            href="/guide"
            onClick={onClose}
            className={cn(
              "flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors border",
              guideActive
                ? "bg-primary/10 text-primary border-primary/20"
                : "bg-primary/5 text-primary/80 border-primary/10 hover:bg-primary/10 hover:text-primary"
            )}
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            使い方ガイド
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-2">
          <p className="px-3 mb-2 text-[0.65rem] font-semibold text-muted-foreground/50 uppercase tracking-widest">
            メニュー
          </p>
          <div className="space-y-1">
          {NAV.map(({ href, label }) => {
            const active = pathname === href || (href !== "/" && pathname.startsWith(href));
            return (
              <Link
                key={href + label}
                href={href}
                onClick={onClose}
                className={cn(
                  "block px-3 py-2.5 rounded-lg text-sm transition-colors",
                  active
                    ? "bg-sidebar-active text-foreground font-medium"
                    : "text-muted-foreground hover:bg-sidebar-hover hover:text-foreground"
                )}
              >
                {label}
              </Link>
            );
          })}
          </div>
        </nav>

        {/* Footer */}
        <div className="px-5 py-5 border-t border-border/30">
          <p className="text-xs text-muted-foreground/60">
            出典: 経済産業省 · 大学ファクトブック 2026
          </p>
        </div>
      </div>
    </>
  );
}
