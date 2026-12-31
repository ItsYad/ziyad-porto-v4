"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Search } from "lucide-react";
import { Language, Theme } from "@/types/portfolio";
import { WORKSPACE_WINDOWS, WindowId } from "./osTypes";
import { asset } from "@/lib/assetPath";

interface CommandPaletteProps {
  isOpen: boolean;
  lang: Language;
  theme: Theme;
  onClose: () => void;
  onOpenWindow: (id: WindowId) => void;
  onToggleLang: () => void;
  onToggleTheme: () => void;
}

export function CommandPalette({
  isOpen,
  lang,
  theme,
  onClose,
  onOpenWindow,
  onToggleLang,
  onToggleTheme,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!isOpen) setQuery("");
  }, [isOpen]);

  const actions = [
    ...WORKSPACE_WINDOWS.map((w) => ({
      id: `win-${w.id}`,
      label: `${w.fileName} — ${w.title[lang]}`,
      group: lang === "id" ? "Jendela" : "Windows",
      run: () => {
        onOpenWindow(w.id);
        onClose();
      },
    })),
    {
      id: "toggle-theme",
      label:
        theme === "light"
          ? lang === "id"
            ? "Ubah ke Mode Gelap"
            : "Switch to Dark Mode"
          : lang === "id"
          ? "Ubah ke Mode Terang"
          : "Switch to Light Mode",
      group: lang === "id" ? "Preferensi" : "Preferences",
      run: () => {
        onToggleTheme();
        onClose();
      },
    },
    {
      id: "toggle-lang",
      label:
        lang === "id"
          ? "Ganti Bahasa ke English (EN)"
          : "Switch Language to Indonesia (ID)",
      group: lang === "id" ? "Preferensi" : "Preferences",
      run: () => {
        onToggleLang();
        onClose();
      },
    },
    {
      id: "open-cv",
      label: lang === "id" ? "Buka CV (PDF)" : "Open CV (PDF)",
      group: lang === "id" ? "Tautan" : "Links",
      run: () => {
        window.open(asset("/CV_Ziyad_Raziq.pdf"), "_blank", "noopener,noreferrer");
        onClose();
      },
    },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/45 flex items-start justify-center pt-24 px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--border-subtle)]">
              <Search className="w-4 h-4 text-[var(--text-secondary)]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === "id"
                    ? "Ketik nama file atau perintah..."
                    : "Type a file name or command..."
                }
                className="flex-1 bg-transparent text-sm focus:outline-none placeholder:text-[var(--text-secondary)]"
              />
              <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[var(--bg)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                ESC
              </kbd>
            </div>

            <div className="max-h-72 overflow-y-auto os-scroll divide-y divide-[var(--border-subtle)]">
              {filtered.length === 0 ? (
                <p className="p-4 text-xs text-[var(--text-secondary)] text-center">
                  {lang === "id" ? "Tidak ada hasil." : "No matching commands."}
                </p>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.run}
                    className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-[var(--bg)] transition-colors cursor-pointer group"
                  >
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)] block">
                        {item.group}
                      </span>
                      <span className="text-sm font-medium group-hover:text-[var(--accent)] transition-colors">
                        {item.label}
                      </span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[var(--text-secondary)] group-hover:text-[var(--accent)]" />
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
