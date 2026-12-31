"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Briefcase,
  Code2,
  Disc3,
  FileText,
  FileUser,
  Image as ImageIcon,
  LogOut,
  Moon,
  Pause,
  Play,
  Sun,
  Terminal,
} from "lucide-react";
import { Language, Theme } from "@/types/portfolio";
import { WindowId } from "@/components/os/osTypes";
import { MusicProvider, useMusic } from "@/components/os/MusicContext";
import { RoomIntro } from "@/components/os/RoomIntro";
import { TapePlayer } from "@/components/os/TapePlayer";
import { OverviewApp } from "@/components/apps/OverviewApp";
import { ProjectsApp } from "@/components/apps/ProjectsApp";
import { LeadershipApp } from "@/components/apps/LeadershipApp";
import { CredentialsApp } from "@/components/apps/CredentialsApp";
import { GalleryApp } from "@/components/apps/GalleryApp";
import { ContactApp } from "@/components/apps/ContactApp";
import { asset } from "@/lib/assetPath";

const SECTIONS: {
  id: WindowId;
  icon: React.ComponentType<{ className?: string }>;
  label: { id: string; en: string };
}[] = [
  { id: "overview", icon: FileUser, label: { id: "Ringkasan", en: "Overview" } },
  { id: "projects", icon: Code2, label: { id: "Proyek", en: "Projects" } },
  { id: "leadership", icon: Briefcase, label: { id: "Kepemimpinan", en: "Leadership" } },
  { id: "credentials", icon: Award, label: { id: "Sertifikat", en: "Credentials" } },
  { id: "gallery", icon: ImageIcon, label: { id: "Galeri", en: "Gallery" } },
  { id: "contact", icon: Terminal, label: { id: "Kontak", en: "Contact" } },
];

function WorkspaceContent() {
  const [hasEntered, setHasEntered] = useState(false);
  const [activeTab, setActiveTab] = useState<WindowId>("overview");
  const [lang, setLang] = useState<Language>("id");
  const [theme, setTheme] = useState<Theme>("light");
  const [playerOpen, setPlayerOpen] = useState(false);
  const { isPlaying, currentTrack, togglePlay } = useMusic();

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.setAttribute("data-theme", "dark");
    } else {
      root.classList.remove("dark");
      root.setAttribute("data-theme", "light");
    }
  }, [theme]);

  if (!hasEntered) {
    return (
      <RoomIntro
        lang={lang}
        onEnterWorkspace={() => setHasEntered(true)}
        onToggleLang={() => setLang((l) => (l === "id" ? "en" : "id"))}
      />
    );
  }

  const renderSection = () => {
    switch (activeTab) {
      case "overview":
        return <OverviewApp lang={lang} onOpenWindow={setActiveTab} />;
      case "projects":
        return <ProjectsApp lang={lang} />;
      case "leadership":
        return <LeadershipApp lang={lang} />;
      case "credentials":
        return <CredentialsApp lang={lang} />;
      case "gallery":
        return <GalleryApp lang={lang} />;
      case "contact":
        return <ContactApp lang={lang} />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="h-[100dvh] w-screen bg-[#141311] md:p-3 flex flex-col overflow-hidden"
    >
      {/* Clean Laptop / Phone Device Frame */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden md:rounded-xl md:border md:border-[#32302C] bg-[var(--bg)] text-[var(--text-primary)] shadow-2xl">
        {/* Desktop Left Sidebar */}
        <aside className="hidden md:flex w-64 shrink-0 flex-col justify-between border-r border-[var(--border)] bg-[var(--surface)] p-5">
          <div>
            <div className="pb-5 border-b border-[var(--border-subtle)]">
              <span className="font-display italic font-bold text-xl text-[var(--accent)]">
                ZR
              </span>
              <h2 className="font-display text-xl font-semibold mt-1">
                Ziyad Raziq
              </h2>
              <p className="font-mono text-[11px] text-[var(--text-secondary)] mt-0.5">
                RPL ITS · Surabaya
              </p>
            </div>

            <nav className="mt-5 space-y-1">
              {SECTIONS.map((sec) => {
                const Icon = sec.icon;
                const active = activeTab === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setActiveTab(sec.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{sec.label[lang]}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Bottom Controls */}
          <div className="space-y-2.5 pt-4 border-t border-[var(--border-subtle)]">
            {/* Compact Music Control */}
            <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[var(--bg)] border border-[var(--border-subtle)]">
              <button
                type="button"
                onClick={() => setPlayerOpen((p) => !p)}
                className="flex items-center gap-2 min-w-0 text-left cursor-pointer"
              >
                <Disc3 className={`w-4 h-4 text-[var(--accent)] shrink-0 ${isPlaying ? "animate-spin" : ""}`} />
                <span className="font-mono text-[11px] truncate">
                  {currentTrack.title}
                </span>
              </button>
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause" : "Play"}
                className="text-[var(--accent)] shrink-0 cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
            </div>

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setLang((l) => (l === "id" ? "en" : "id"))}
                className="flex-1 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg)] font-mono text-xs font-medium cursor-pointer"
              >
                {lang.toUpperCase()}
              </button>
              <button
                type="button"
                onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
                aria-label="Toggle theme"
                className="px-3 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg)] cursor-pointer"
              >
                {theme === "light" ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => setHasEntered(false)}
                title={lang === "id" ? "Kembali ke Meja 3D" : "Back to 3D Desk"}
                className="px-3 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </aside>

        {/* Mobile Top Navigation Bar */}
        <header className="md:hidden shrink-0 border-b border-[var(--border)] bg-[var(--surface)]">
          <div className="flex items-center justify-between px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="font-display italic font-bold text-lg text-[var(--accent)]">
                ZR
              </span>
              <span className="font-display font-semibold text-sm">
                Ziyad Raziq
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPlayerOpen((p) => !p)}
                aria-label="Music player"
                className="p-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg)] cursor-pointer"
              >
                <Disc3 className={`w-3.5 h-3.5 text-[var(--accent)] ${isPlaying ? "animate-spin" : ""}`} />
              </button>
              <button
                type="button"
                onClick={() => setLang((l) => (l === "id" ? "en" : "id"))}
                className="px-2 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg)] font-mono text-[11px] cursor-pointer"
              >
                {lang.toUpperCase()}
              </button>
              <button
                type="button"
                onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
                aria-label="Toggle theme"
                className="p-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg)] cursor-pointer"
              >
                {theme === "light" ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => setHasEntered(false)}
                aria-label="Back to 3D Desk"
                className="p-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg)] cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <nav className="flex gap-1.5 px-3 pb-2.5 overflow-x-auto no-scrollbar">
            {SECTIONS.map((sec) => {
              const active = activeTab === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setActiveTab(sec.id)}
                  className={`px-3 py-2 min-h-[40px] rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                      : "bg-[var(--bg)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                  }`}
                >
                  {sec.label[lang]}
                </button>
              );
            })}
          </nav>
        </header>

        {/* Main Content Area (Clean, Direct, To-The-Point) */}
        <main className="flex-1 overflow-y-auto os-scroll bg-[var(--bg)]">
          <div className="max-w-4xl mx-auto px-5 sm:px-10 py-8 sm:py-10">
            {/* Top Action Strip */}
            <div className="flex items-center justify-between pb-6 mb-6 border-b border-[var(--border-subtle)]">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--text-secondary)]">
                {SECTIONS.find((s) => s.id === activeTab)?.label[lang]}
              </span>
              <a
                href={asset("/CV_Ziyad_Raziq.pdf")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent)] hover:underline"
              >
                <FileText className="w-3.5 h-3.5" />
                CV PDF
              </a>
            </div>

            {renderSection()}
          </div>
        </main>
      </div>

      <TapePlayer
        isOpen={playerOpen}
        lang={lang}
        onClose={() => setPlayerOpen(false)}
      />
    </motion.div>
  );
}

export default function EditorialWorkspacePage() {
  return (
    <MusicProvider>
      <WorkspaceContent />
    </MusicProvider>
  );
}
