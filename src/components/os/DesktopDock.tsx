"use client";

import {
  Award,
  Briefcase,
  Code2,
  FileUser,
  Image as ImageIcon,
  Terminal,
} from "lucide-react";
import { Language } from "@/types/portfolio";
import { WORKSPACE_WINDOWS, WindowId, WindowRuntimeState } from "./osTypes";

interface DesktopDockProps {
  windows: Record<WindowId, WindowRuntimeState>;
  activeId: WindowId | null;
  lang: Language;
  onOpenWindow: (id: WindowId) => void;
}

const ICONS: Record<WindowId, React.ComponentType<{ className?: string }>> = {
  overview: FileUser,
  projects: Code2,
  leadership: Briefcase,
  credentials: Award,
  gallery: ImageIcon,
  contact: Terminal,
};

export function DesktopDock({
  windows,
  activeId,
  lang,
  onOpenWindow,
}: DesktopDockProps) {
  return (
    <aside
      aria-label="Workspace navigation"
      className="
        w-full md:w-28 shrink-0
        flex md:flex-col gap-2 p-3 sm:p-4
        overflow-x-auto md:overflow-visible
        border-b md:border-b-0 md:border-r border-[var(--border-subtle)]
        bg-[var(--bg)]/85 z-30
      "
    >
      {WORKSPACE_WINDOWS.map((win) => {
        const Icon = ICONS[win.id];
        const runtime = windows[win.id];
        const isOpen = runtime.isOpen && !runtime.isMinimized;
        const isFocused = activeId === win.id && isOpen;

        return (
          <button
            key={win.id}
            type="button"
            onClick={() => onOpenWindow(win.id)}
            className={`
              group relative flex md:flex-col items-center md:justify-center gap-2.5 md:gap-1.5
              px-3 py-2 md:py-3 rounded-lg border text-left md:text-center shrink-0
              transition-transform duration-150 active:scale-95 cursor-pointer
              ${
                isFocused
                  ? "bg-[var(--surface)] border-[var(--accent)] text-[var(--accent)]"
                  : isOpen
                  ? "bg-[var(--surface)] border-[var(--border)] text-[var(--text-primary)]"
                  : "bg-transparent border-transparent hover:bg-[var(--surface)] hover:border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }
            `}
          >
            <Icon className="w-4 h-4 md:w-5 md:h-5 shrink-0" />
            <span className="font-mono text-[11px] font-medium whitespace-nowrap">
              {win.fileName.split(".")[0]}
            </span>

            {/* Open indicator dot */}
            {runtime.isOpen && (
              <span
                aria-hidden="true"
                className={`w-1.5 h-1.5 rounded-full ${
                  isFocused
                    ? "bg-[var(--accent)]"
                    : "bg-[var(--text-secondary)]/50"
                }`}
              />
            )}
            <span className="sr-only">{win.title[lang]}</span>
          </button>
        );
      })}
    </aside>
  );
}
