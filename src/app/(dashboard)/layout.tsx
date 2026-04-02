"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { MobileNav } from "@/components/layout/mobile-nav";
import { TooltipProvider } from "@/components/ui/tooltip";
import { MyUniversityProvider } from "@/context/my-university";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  return (
    <MyUniversityProvider>
      <TooltipProvider>
        <div className="flex h-screen bg-background">
          <Sidebar />
          <MobileNav open={mobileOpen} onClose={closeMobile} />
          <div className="flex-1 flex flex-col min-w-0">
            <Header onMenuClick={() => setMobileOpen(true)} />
            <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">{children}</main>
            <footer className="border-t border-border/30 py-4 text-center text-xs text-muted-foreground/70">
              <span>
                出典: 経済産業省「大学ファクトブック2026」（2026年3月31日公開）
                <span className="mx-1.5">·</span>
                産連調査のデータを反映
              </span>
              <span className="mx-2">|</span>
              <Link href="/terms" className="hover:text-foreground transition-colors underline underline-offset-2">
                利用規約
              </Link>
            </footer>
          </div>
        </div>
      </TooltipProvider>
    </MyUniversityProvider>
  );
}
