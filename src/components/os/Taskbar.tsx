"use client";

import { useEffect, useState } from "react";
import {
  BatteryCharging,
  Command,
  Disc3,
  Moon,
  Pause,
  Play,
  Sun,
  Wifi,
} from "lucide-react";
import { Language, Theme } from "@/types/portfolio";
import { useMusic } from "./MusicContext";
import { WORKSPACE_WINDOWS, WindowId } from "./osTypes";
import { profileData } from "@/data/profile";
import { asset } from "@/lib/assetPath";

interface MacMenuBarProps {
  lang: Language;
  theme: Theme;
  activeAppName: string;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
  onToggleMusicPlayer: () => void;
  onOpenWindow: (id: WindowId) => void;
  onShowGuide: () => void;
  onExitToRoom: () => void;
}

type MenuKey = "File" | "Edit" | "View" | "Go" | "Help" | "wifi" | "battery" | "clock" | null;

export function MacMenuBar({
  lang,
  theme,
  activeAppName,
  onToggleLang,
  onToggleTheme,
  onOpenCommandPalette,
  onToggleMusicPlayer,
  onOpenWindow,
  onShowGuide,
  onExitToRoom,
}: MacMenuBarProps) {
  const [clock, setClock] = useState("");
  const [fullDate, setFullDate] = useState("");
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const { isPlaying, currentTrack, togglePlay } = useMusic();

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString("en-US", {
          weekday: "short",
          hour: "numeric",
          minute: "2-digit",
        })
      );
      setFullDate(
        now.toLocaleDateString(lang === "id" ? "id-ID" : "en-US", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      );
    };
    update();
    const timer = setInterval(update, 30_000);
    return () => clearInterval(timer);
  }, [lang]);

  const toggleMenu = (key: MenuKey) => {
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  return (
    <header className="relative h-7 px-3 sm:px-4 flex items-center justify-between bg-[var(--surface)]/90 backdrop-blur-md border-b border-[var(--border-subtle)] text-[var(--text-primary)] select-none z-50 shrink-0 text-xs">
      {/* Backdrop to close open menu */}
      {openMenu && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setOpenMenu(null)}
        />
      )}

      {/* Left Interactive macOS Menu Items */}
      <div className="relative z-50 flex items-center gap-2.5 sm:gap-3.5 min-w-0">
        <button
          type="button"
          onClick={() => onOpenWindow("overview")}
          className="font-display italic font-bold text-sm text-[var(--accent)] cursor-pointer"
        >
          ZR
        </button>
        <span className="font-semibold truncate">{activeAppName}</span>

        <nav className="hidden md:flex items-center gap-1 text-[var(--text-secondary)]">
          {(["File", "Edit", "View", "Go", "Help"] as const).map((item) => (
            <div key={item} className="relative">
              <button
                type="button"
                onClick={() => toggleMenu(item)}
                className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
                  openMenu === item
                    ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                    : "hover:bg-[var(--bg)] hover:text-[var(--text-primary)]"
                }`}
              >
                {item}
              </button>

              {openMenu === item && (
                <div className="absolute left-0 top-7 w-52 rounded-lg border border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md shadow-xl p-1.5 text-xs text-[var(--text-primary)] z-50">
                  {item === "File" && (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          onOpenWindow("overview");
                          setOpenMenu(null);
                        }}
                        className="w-full text-left px-2.5 py-1.5 rounded hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer"
                      >
                        {lang === "id" ? "Buka Profil (Overview)" : "Open Overview"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          window.open(asset("/CV_Ziyad_Raziq.pdf"), "_blank", "noopener,noreferrer");
                          setOpenMenu(null);
                        }}
                        className="w-full text-left px-2.5 py-1.5 rounded hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer"
                      >
                        {lang === "id" ? "Buka CV (PDF)" : "Open CV (PDF)"}
                      </button>
                      <div className="my-1 border-t border-[var(--border-subtle)]" />
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenu(null);
                          onExitToRoom();
                        }}
                        className="w-full text-left px-2.5 py-1.5 rounded hover:bg-red-500/15 hover:text-red-500 cursor-pointer"
                      >
                        {lang === "id" ? "Kembali ke Meja 3D" : "Return to 3D Desk"}
                      </button>
                    </>
                  )}

                  {item === "Edit" && (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(profileData.email).catch(() => {});
                          setOpenMenu(null);
                        }}
                        className="w-full text-left px-2.5 py-1.5 rounded hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer"
                      >
                        {lang === "id" ? "Salin Email Ziyad" : "Copy Ziyad's Email"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenu(null);
                          onOpenCommandPalette();
                        }}
                        className="w-full text-left px-2.5 py-1.5 rounded hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer"
                      >
                        {lang === "id" ? "Cari Cepat (Ctrl+K)" : "Quick Find (Ctrl+K)"}
                      </button>
                    </>
                  )}

                  {item === "View" && (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          onToggleTheme();
                          setOpenMenu(null);
                        }}
                        className="w-full text-left px-2.5 py-1.5 rounded hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer"
                      >
                        {theme === "light"
                          ? lang === "id"
                            ? "Mode Gelap"
                            : "Dark Mode"
                          : lang === "id"
                          ? "Mode Terang"
                          : "Light Mode"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onToggleLang();
                          setOpenMenu(null);
                        }}
                        className="w-full text-left px-2.5 py-1.5 rounded hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer"
                      >
                        {lang === "id" ? "Bahasa: English" : "Language: Indonesia"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onToggleMusicPlayer();
                          setOpenMenu(null);
                        }}
                        className="w-full text-left px-2.5 py-1.5 rounded hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer"
                      >
                        {lang === "id" ? "Pemutar Musik" : "Music Player"}
                      </button>
                    </>
                  )}

                  {item === "Go" &&
                    WORKSPACE_WINDOWS.map((w) => (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => {
                          onOpenWindow(w.id);
                          setOpenMenu(null);
                        }}
                        className="w-full text-left px-2.5 py-1.5 rounded hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer flex justify-between"
                      >
                        <span>{w.title[lang]}</span>
                        <span className="font-mono text-[10px] opacity-70">
                          {w.code}
                        </span>
                      </button>
                    ))}

                  {item === "Help" && (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          onShowGuide();
                          setOpenMenu(null);
                        }}
                        className="w-full text-left px-2.5 py-1.5 rounded hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer"
                      >
                        {lang === "id" ? "Tampilkan Panduan Singkat" : "Show Quick Guide"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onOpenWindow("contact");
                          setOpenMenu(null);
                        }}
                        className="w-full text-left px-2.5 py-1.5 rounded hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer"
                      >
                        {lang === "id" ? "Hubungi Ziyad" : "Contact Ziyad"}
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>

      {/* Right Interactive macOS System Tray */}
      <div className="relative z-50 flex items-center gap-2 sm:gap-2.5 shrink-0">
        {/* Music Mini-Controller */}
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-[var(--bg)] border border-[var(--border-subtle)]">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause music" : "Play music"}
            className="text-[var(--accent)] hover:opacity-80 cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="w-3 h-3" />
            ) : (
              <Play className="w-3 h-3" />
            )}
          </button>
          <button
            type="button"
            onClick={onToggleMusicPlayer}
            className="hidden sm:inline-flex items-center gap-1 font-mono text-[10px] text-[var(--text-primary)] hover:text-[var(--accent)] max-w-[130px] truncate cursor-pointer"
          >
            <Disc3 className={`w-3 h-3 shrink-0 ${isPlaying ? "animate-spin" : ""}`} />
            <span className="truncate">{currentTrack.title}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onOpenCommandPalette}
          title="Spotlight Search (Ctrl+K)"
          className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
        >
          <Command className="w-3 h-3" />
        </button>

        <button
          type="button"
          onClick={onToggleLang}
          className="font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded hover:bg-[var(--bg)] cursor-pointer"
        >
          {lang.toUpperCase()}
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label="Toggle theme"
          className="hover:text-[var(--accent)] cursor-pointer"
        >
          {theme === "light" ? (
            <Moon className="w-3.5 h-3.5" />
          ) : (
            <Sun className="w-3.5 h-3.5" />
          )}
        </button>

        {/* Interactive Wi-Fi */}
        <div className="relative hidden sm:block">
          <button
            type="button"
            onClick={() => toggleMenu("wifi")}
            aria-label="Wi-Fi status"
            className="p-0.5 rounded hover:bg-[var(--bg)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <Wifi className="w-3.5 h-3.5" />
          </button>
          {openMenu === "wifi" && (
            <div className="absolute right-0 top-7 w-52 rounded-lg border border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md shadow-xl p-3 text-xs z-50">
              <p className="font-semibold">Wi-Fi: Connected</p>
              <p className="font-mono text-[10px] text-[var(--accent)] mt-1">
                ITS-Informatics-5G
              </p>
              <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">
                Surabaya, Indonesia
              </p>
            </div>
          )}
        </div>

        {/* Interactive Battery */}
        <div className="relative hidden sm:block">
          <button
            type="button"
            onClick={() => toggleMenu("battery")}
            aria-label="Battery status"
            className="inline-flex items-center gap-1 px-1 py-0.5 rounded hover:bg-[var(--bg)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-mono text-[10px] cursor-pointer"
          >
            99%
            <BatteryCharging className="w-3.5 h-3.5 text-emerald-500" />
          </button>
          {openMenu === "battery" && (
            <div className="absolute right-0 top-7 w-48 rounded-lg border border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md shadow-xl p-3 text-xs z-50">
              <p className="font-semibold">Battery: 99%</p>
              <p className="text-[11px] text-[var(--text-secondary)] mt-1">
                {lang === "id"
                  ? "Sumber daya: Adaptor Terpasang"
                  : "Power Source: Power Adapter"}
              </p>
            </div>
          )}
        </div>

        {/* Interactive Clock */}
        {clock && (
          <div className="relative hidden sm:block">
            <button
              type="button"
              onClick={() => toggleMenu("clock")}
              className="font-mono text-[11px] font-medium px-1.5 py-0.5 rounded hover:bg-[var(--bg)] cursor-pointer"
            >
              {clock}
            </button>
            {openMenu === "clock" && (
              <div className="absolute right-0 top-7 w-56 rounded-lg border border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md shadow-xl p-3 text-xs z-50">
                <p className="font-mono text-[10px] uppercase text-[var(--accent)]">
                  WIB · Surabaya
                </p>
                <p className="font-display text-sm font-semibold mt-1">
                  {fullDate}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
