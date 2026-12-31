"use client";

import { useEffect, useState } from "react";
import { Command, Moon, Sun } from "lucide-react";
import { Language, Theme } from "@/types/portfolio";

interface TopBarProps {
  lang: Language;
  theme: Theme;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
}

export function TopBar({
  lang,
  theme,
  onToggleLang,
  onToggleTheme,
  onOpenCommandPalette,
}: TopBarProps) {
  const [timeStr, setTimeStr] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 30_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-11 px-4 sm:px-6 flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] select-none z-40 shrink-0">
      {/* Left Identity */}
      <div className="flex items-center gap-3">
        <span className="font-display italic font-semibold text-base tracking-tight text-[var(--accent)]">
          ZR
        </span>
        <span className="h-3.5 w-[1px] bg-[var(--border)]" />
        <span className="font-mono text-xs font-medium tracking-tight">
          ZiyadOS
        </span>
        <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-secondary)]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          Surabaya, ID
        </span>
      </div>

      {/* Center Command Trigger */}
      <button
        type="button"
        onClick={onOpenCommandPalette}
        className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg)] hover:border-[var(--accent)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
      >
        <Command className="w-3 h-3 text-[var(--accent)]" />
        <span>
          {lang === "id" ? "Cari menu atau perintah..." : "Jump to window or action..."}
        </span>
        <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[var(--surface)] border border-[var(--border-subtle)]">
          Ctrl K
        </kbd>
      </button>

      {/* Right Controls */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onOpenCommandPalette}
          aria-label="Open command palette"
          className="sm:hidden p-1.5 rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
        >
          <Command className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={onToggleLang}
          className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg)] hover:border-[var(--accent)] transition-colors cursor-pointer"
        >
          {lang === "id" ? "ID / EN" : "EN / ID"}
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label="Toggle light/dark mode"
          className="p-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg)] hover:border-[var(--accent)] text-[var(--text-primary)] transition-colors cursor-pointer"
        >
          {theme === "light" ? (
            <Moon className="w-3.5 h-3.5" />
          ) : (
            <Sun className="w-3.5 h-3.5" />
          )}
        </button>

        {timeStr && (
          <span className="hidden md:inline font-mono text-[11px] text-[var(--text-secondary)] pl-1">
            {timeStr}
          </span>
        )}
      </div>
    </header>
  );
}
