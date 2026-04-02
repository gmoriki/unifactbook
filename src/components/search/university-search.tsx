"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { UNIVERSITIES } from "@/data/universities";

const TYPE_BADGE: Record<string, string> = {
  "国立": "bg-badge-kokuritsu-bg text-badge-kokuritsu-text border border-badge-kokuritsu-border",
  "公立": "bg-badge-kouritsu-bg text-badge-kouritsu-text border border-badge-kouritsu-border",
  "私立": "bg-badge-shiritsu-bg text-badge-shiritsu-text border border-badge-shiritsu-border",
};

interface UniversitySearchProps {
  variant?: "desktop" | "mobile";
}

export function UniversitySearch({ variant = "desktop" }: UniversitySearchProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);

  // ⌘K shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  // Focus input when opening
  useEffect(() => {
    if (open) {
      // Small delay to ensure DOM is ready
      requestAnimationFrame(() => {
        setQuery("");
        inputRef.current?.focus();
      });
    }
  }, [open]);

  const filtered = useMemo(() => {
    if (!query.trim()) return UNIVERSITIES.slice(0, 30);
    const lq = query.toLowerCase();
    return UNIVERSITIES.filter(
      (u) =>
        u.name.toLowerCase().includes(lq) ||
        u.pref.includes(query) ||
        u.type.includes(query)
    ).slice(0, 30);
  }, [query]);

  const handleSelect = (name: string) => {
    router.push(`/university/${encodeURIComponent(name)}`);
    setOpen(false);
  };

  return (
    <>
      {/* Trigger button */}
      {variant === "desktop" ? (
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 w-full px-3 py-2 text-sm text-muted-foreground bg-muted border border-border rounded-lg hover:bg-elevated transition-colors"
        >
          <Search className="w-4 h-4" />
          <span>大学を検索...</span>
          <kbd className="ml-auto pointer-events-none hidden sm:inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-xs font-medium text-muted-foreground">
            <span className="text-xs">⌘</span>K
          </kbd>
        </button>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="p-2 rounded-md hover:bg-elevated transition-colors"
          aria-label="大学を検索"
        >
          <Search className="w-5 h-5 text-muted-foreground" />
        </button>
      )}

      {/* Modal overlay */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh]">
          {/* Backdrop */}
          <div
            ref={backdropRef}
            className="absolute inset-0 bg-black/20 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />

          {/* Dialog */}
          <div className="relative z-10 w-full max-w-md mx-4 bg-popover rounded-xl shadow-2xl ring-1 ring-border/50 overflow-hidden">
            {/* Search input */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
              <Search className="w-4 h-4 text-muted-foreground shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="大学名を入力..."
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && filtered.length > 0) {
                    handleSelect(filtered[0].name);
                  }
                }}
              />
              <button
                onClick={() => setOpen(false)}
                className="p-1 rounded-md hover:bg-muted text-muted-foreground"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-72 overflow-y-auto py-1">
              {filtered.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted-foreground">
                  見つかりませんでした
                </p>
              ) : (
                <div className="px-1">
                  <p className="px-3 py-1.5 text-xs font-medium text-muted-foreground">
                    大学
                  </p>
                  {filtered.map((u) => (
                    <button
                      key={u.name}
                      onClick={() => handleSelect(u.name)}
                      className="flex items-center w-full px-3 py-2 text-sm rounded-lg hover:bg-muted transition-colors text-left"
                    >
                      <span className="flex-1 truncate">{u.name}</span>
                      <Badge
                        variant="secondary"
                        className={TYPE_BADGE[u.type]}
                      >
                        {u.type}
                      </Badge>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
