"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  BatteryCharging,
  Briefcase,
  ChevronLeft,
  Code2,
  Disc3,
  FileUser,
  Image as ImageIcon,
  LogOut,
  Moon,
  Pause,
  Play,
  SkipForward,
  Sun,
  Terminal,
  Wifi,
} from "lucide-react";
import { Language, Theme } from "@/types/portfolio";
import { WORKSPACE_WINDOWS, WindowId } from "./osTypes";
import { useMusic } from "./MusicContext";
import { asset } from "@/lib/assetPath";

interface MobileOSProps {
  lang: Language;
  theme: Theme;
  activeApp: WindowId | null;
  onSelectApp: (id: WindowId | null) => void;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onOpenPlayer: () => void;
  onExitToRoom: () => void;
  renderApp: (id: WindowId) => React.ReactNode;
}

const APP_META: Record<
  WindowId,
  {
    icon: React.ComponentType<{ className?: string }>;
    color: string;
    label: { id: string; en: string };
  }
> = {
  overview: {
    icon: FileUser,
    color: "bg-[#2447E5] text-white",
    label: { id: "Profil", en: "Overview" },
  },
  projects: {
    icon: Code2,
    color: "bg-[#151817] text-white",
    label: { id: "Proyek", en: "Projects" },
  },
  leadership: {
    icon: Briefcase,
    color: "bg-[#B7791F] text-white",
    label: { id: "Organisasi", en: "Leadership" },
  },
  credentials: {
    icon: Award,
    color: "bg-[#2F855A] text-white",
    label: { id: "Sertifikat", en: "Awards" },
  },
  gallery: {
    icon: ImageIcon,
    color: "bg-[#805AD5] text-white",
    label: { id: "Galeri", en: "Gallery" },
  },
  contact: {
    icon: Terminal,
    color: "bg-[#4A5568] text-white",
    label: { id: "Kontak", en: "Contact" },
  },
};

export function MobileOS({
  lang,
  theme,
  activeApp,
  onSelectApp,
  onToggleLang,
  onToggleTheme,
  onOpenPlayer,
  onExitToRoom,
  renderApp,
}: MobileOSProps) {
  const [timeStr, setTimeStr] = useState("");
  const { isPlaying, currentTrack, togglePlay, nextTrack } = useMusic();

  useEffect(() => {
    const update = () => {
      setTimeStr(
        new Date().toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    };
    update();
    const timer = setInterval(update, 30_000);
    return () => clearInterval(timer);
  }, []);

  const currentConfig = WORKSPACE_WINDOWS.find((w) => w.id === activeApp);

  return (
    <div className="h-[100dvh] w-screen bg-[#0D0E10] p-2 flex flex-col overflow-hidden">
      {/* Realistic Smartphone Frame */}
      <div className="relative flex-1 flex flex-col rounded-[30px] border-[3px] border-[#2C2E33] bg-[var(--bg)] text-[var(--text-primary)] overflow-hidden shadow-2xl">
        {/* iOS Status Bar + Dynamic Island */}
        <div className="h-9 px-5 flex items-center justify-between bg-[var(--surface)]/90 backdrop-blur-md border-b border-[var(--border-subtle)] text-[11px] font-mono z-30 shrink-0">
          <span className="font-semibold">{timeStr || "09:41"}</span>

          {/* Dynamic Island Pill */}
          <div className="w-24 h-5 rounded-full bg-[#0D0E10] flex items-center justify-between px-2.5">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isPlaying ? "bg-emerald-400 animate-pulse" : "bg-[#2C2E33]"
              }`}
            />
            <span className="w-2 h-2 rounded-full bg-[#1C1F26] border border-[#2F333D]" />
          </div>

          <div className="flex items-center gap-1.5">
            <Wifi className="w-3.5 h-3.5" />
            <BatteryCharging className="w-3.5 h-3.5 text-emerald-500" />
          </div>
        </div>

        {/* Main Phone Screen */}
        <div
          style={{ backgroundImage: `url('${asset("/images/wallpaper-mac.jpg")}')` }}
          className="relative flex-1 bg-cover bg-center overflow-hidden flex flex-col"
        >
          <div
            className={`absolute inset-0 pointer-events-none ${
              theme === "dark" ? "bg-black/45" : "bg-black/15"
            }`}
          />

          <AnimatePresence mode="wait">
            {!activeApp ? (
              /* Smartphone Home Screen */
              <motion.div
                key="home"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="relative z-10 flex-1 flex flex-col justify-between p-4 overflow-y-auto os-scroll"
              >
                <div className="space-y-3.5">
                  {/* Top Quick Controls Row */}
                  <div className="flex items-center justify-between">
                    <div className="px-3 py-1.5 rounded-2xl bg-[var(--surface)]/85 backdrop-blur-md border border-[var(--border)]">
                      <p className="font-display italic font-semibold text-sm text-[var(--accent)]">
                        ZiyadOS Mobile
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={onToggleLang}
                        className="font-mono text-[10px] font-semibold px-2.5 py-1.5 rounded-xl bg-[var(--surface)]/85 backdrop-blur-md border border-[var(--border)] cursor-pointer"
                      >
                        {lang.toUpperCase()}
                      </button>
                      <button
                        type="button"
                        onClick={onToggleTheme}
                        aria-label="Toggle theme"
                        className="p-1.5 rounded-xl bg-[var(--surface)]/85 backdrop-blur-md border border-[var(--border)] cursor-pointer"
                      >
                        {theme === "light" ? (
                          <Moon className="w-3.5 h-3.5" />
                        ) : (
                          <Sun className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Bio Status Widget */}
                  <div className="p-4 rounded-2xl bg-[var(--surface)]/90 backdrop-blur-md border border-[var(--border)] shadow-md">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--accent)]">
                      ITS Surabaya · RPL &apos;24
                    </p>
                    <h1 className="font-display text-2xl font-semibold mt-0.5">
                      Ziyad Raziq
                    </h1>
                    <p className="text-xs text-[var(--text-secondary)] mt-1">
                      {lang === "id"
                        ? "CEO Flexoo · Kepala Biro R&D EDD HMTC · Software Engineering"
                        : "CEO Flexoo · Head of R&D EDD HMTC · Software Engineering"}
                    </p>
                  </div>

                  {/* Music Widget */}
                  <div className="p-3.5 rounded-2xl bg-[var(--surface)]/90 backdrop-blur-md border border-[var(--border)] shadow-md flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={onOpenPlayer}
                      className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#D8B888] text-[#181512] flex items-center justify-center shrink-0">
                        <Disc3 className={`w-5 h-5 ${isPlaying ? "animate-spin" : ""}`} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold truncate">
                          {currentTrack.title}
                        </p>
                        <p className="font-mono text-[10px] text-[var(--text-secondary)] truncate">
                          {currentTrack.artist}
                        </p>
                      </div>
                    </button>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={togglePlay}
                        aria-label={isPlaying ? "Pause" : "Play"}
                        className="p-2 rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] cursor-pointer"
                      >
                        {isPlaying ? (
                          <Pause className="w-3.5 h-3.5" />
                        ) : (
                          <Play className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={nextTrack}
                        aria-label="Next"
                        className="p-2 rounded-xl bg-[var(--bg)] border border-[var(--border-subtle)] cursor-pointer"
                      >
                        <SkipForward className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* App Icon Grid */}
                  <div className="grid grid-cols-3 gap-3.5 pt-2">
                    {WORKSPACE_WINDOWS.map((win) => {
                      const { icon: Icon, color, label } = APP_META[win.id];
                      return (
                        <button
                          key={win.id}
                          type="button"
                          onClick={() => onSelectApp(win.id)}
                          className="flex flex-col items-center gap-1.5 cursor-pointer active:scale-95 transition-transform"
                        >
                          <div
                            className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center shadow-lg`}
                          >
                            <Icon className="w-6 h-6" />
                          </div>
                          <span className="font-mono text-[11px] font-medium text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
                            {label[lang]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Bottom Phone Dock */}
                <div className="mt-4 px-4 py-2.5 rounded-2xl bg-[var(--surface)]/80 backdrop-blur-md border border-[var(--border)] flex items-center justify-around">
                  <button
                    type="button"
                    onClick={() => onSelectApp("overview")}
                    className="flex flex-col items-center gap-0.5 cursor-pointer"
                  >
                    <FileUser className="w-5 h-5 text-[var(--accent)]" />
                    <span className="font-mono text-[9px]">
                      {lang === "id" ? "Profil" : "Profile"}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectApp("projects")}
                    className="flex flex-col items-center gap-0.5 cursor-pointer"
                  >
                    <Code2 className="w-5 h-5" />
                    <span className="font-mono text-[9px]">
                      {lang === "id" ? "Proyek" : "Projects"}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={onOpenPlayer}
                    className="flex flex-col items-center gap-0.5 cursor-pointer"
                  >
                    <Disc3 className="w-5 h-5 text-[#B7791F]" />
                    <span className="font-mono text-[9px]">
                      {lang === "id" ? "Musik" : "Music"}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={onExitToRoom}
                    className="flex flex-col items-center gap-0.5 cursor-pointer"
                  >
                    <LogOut className="w-5 h-5 text-[var(--text-secondary)]" />
                    <span className="font-mono text-[9px]">
                      {lang === "id" ? "Meja 3D" : "3D Desk"}
                    </span>
                  </button>
                </div>
              </motion.div>
            ) : (
              /* Fullscreen Mobile App View */
              <motion.div
                key={activeApp}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 18 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-20 flex-1 flex flex-col bg-[var(--surface)] text-[var(--text-primary)] overflow-hidden"
              >
                {/* iOS App Navigation Header */}
                <div className="h-11 px-3 flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg)]/85 shrink-0">
                  <button
                    type="button"
                    onClick={() => onSelectApp(null)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    {lang === "id" ? "Beranda" : "Home"}
                  </button>
                  <span className="font-mono text-xs font-semibold truncate px-2">
                    {currentConfig?.title[lang]}
                  </span>
                  <span className="w-12" />
                </div>

                <div className="flex-1 overflow-y-auto os-scroll p-4">
                  {renderApp(activeApp)}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* iOS Home Indicator Bar */}
        <button
          type="button"
          onClick={() => onSelectApp(null)}
          aria-label="Return to phone home screen"
          className="h-5 bg-[var(--surface)] flex items-center justify-center shrink-0 cursor-pointer border-t border-[var(--border-subtle)]"
        >
          <span className="w-28 h-1 rounded-full bg-[var(--text-primary)]/30" />
        </button>
      </div>
    </div>
  );
}
