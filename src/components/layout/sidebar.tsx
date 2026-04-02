"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMyUniversity } from "@/context/my-university";

export function Sidebar() {
  const pathname = usePathname();
  const { myUniv } = useMyUniversity();

  const NAV = [
    { href: "/", label: "ダッシュボード" },
    { href: "/ranking", label: "ランキング" },
    {
      href: "/university",
      label: myUniv ? `マイ大学` : "大学を選ぶ",
      accent: !myUniv,
    },
    { href: "/compare", label: "大学比較" },
  ];

  const guideActive = pathname === "/guide";

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-56 lg:border-r border-sidebar-border bg-sidebar">
      {/* Brand */}
      <div className="px-5 pt-6 pb-5">
        <Link href="/" className="block">
          <h1 className="text-lg font-bold tracking-tight text-foreground leading-tight">
            大学ファクトブック
            <br />
            Viewer
          </h1>
          <a
            href="https://gmoriki.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground/70 mt-1 hover:text-primary transition-colors"
          >
            by gmoriki
          </a>
        </Link>
      </div>

      {/* Guide — 目立つ位置に分離 */}
      <div className="px-3 mb-4">
        <Link
          href="/guide"
          className={cn(
            "flex items-center gap-2.5 px-4 py-3 rounded-lg text-sm font-medium transition-colors border",
            guideActive
              ? "bg-primary/10 text-primary border-primary/20"
              : "bg-primary/5 text-primary/80 border-primary/10 hover:bg-primary/10 hover:text-primary"
          )}
        >
          <BookOpen className="w-4 h-4 shrink-0" />
          使い方ガイド
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3">
        <p className="px-3 mb-2 text-[0.65rem] font-semibold text-muted-foreground/50 uppercase tracking-widest">
          メニュー
        </p>
        <div className="space-y-1">
          {NAV.map(({ href, label, accent }) => {
            const active =
              pathname === href ||
              (href !== "/" && pathname.startsWith(href));
            return (
              <Link
                key={href + label}
                href={href}
                className={cn(
                  "block px-3 py-2.5 rounded-lg text-sm transition-colors",
                  active
                    ? "bg-sidebar-active text-foreground font-medium"
                    : "text-muted-foreground hover:bg-sidebar-hover hover:text-foreground",
                  accent && !active && "text-primary font-medium"
                )}
              >
                {label}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Footer — source only, マイ大学 is now in header */}
      <div className="px-5 py-5 border-t border-border/30">
        <p className="text-xs text-muted-foreground/60 leading-relaxed">
          出典: 経済産業省
          <br />
          大学ファクトブック 2026
        </p>
      </div>
    </aside>
  );
}
