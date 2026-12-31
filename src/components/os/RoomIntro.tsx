"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Disc3 } from "lucide-react";
import { Language } from "@/types/portfolio";
import { Desk3DScene } from "./Desk3DScene";
import { TapePlayer } from "./TapePlayer";

interface RoomIntroProps {
  lang: Language;
  onEnterWorkspace: () => void;
  onToggleLang: () => void;
}

export function RoomIntro({
  lang,
  onEnterWorkspace,
  onToggleLang,
}: RoomIntroProps) {
  const [isZooming, setIsZooming] = useState(false);
  const [tapeOpen, setTapeOpen] = useState(false);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);

  const triggerEnter = () => {
    if (isZooming) return;
    setIsZooming(true);
    setTimeout(() => {
      onEnterWorkspace();
    }, 520);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: isZooming ? 0 : 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative h-[100dvh] w-screen overflow-hidden bg-[#0B0E17] text-[#F3EFE6] select-none"
    >
      {/* Minimal Top Bar */}
      <div className="fixed top-0 inset-x-0 z-30 flex items-center justify-between px-5 sm:px-8 py-4 pointer-events-none">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D8B888] pointer-events-auto">
          Ziyad Raziq · ITS RPL &apos;24
        </span>
        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            type="button"
            onClick={() => setTapeOpen((o) => !o)}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 rounded border border-[#3E352B] bg-[#191613]/85 text-[#D8B888] hover:border-[#D8B888] transition-colors cursor-pointer"
          >
            <Disc3 className="w-3.5 h-3.5" />
            Tape
          </button>
          <button
            type="button"
            onClick={onToggleLang}
            className="font-mono text-[11px] px-2.5 py-1 rounded border border-[#3E352B] bg-[#191613]/85 text-[#E5DEC9] hover:border-[#D8B888] transition-colors cursor-pointer"
          >
            {lang.toUpperCase()}
          </button>
        </div>
      </div>

      {/* Clean 3D Desk Scene */}
      <div className="absolute inset-0 z-20">
        <Desk3DScene
          lang={lang}
          isZooming={isZooming}
          onClickDevice={triggerEnter}
          onClickTape={() => setTapeOpen(true)}
          onHoverObject={setHoverLabel}
        />
      </div>

      {/* Clean Bottom CTA Bar (To-The-Point!) */}
      <div className="fixed bottom-5 inset-x-0 z-30 px-4 flex flex-col items-center gap-2.5 pointer-events-none">
        {hoverLabel && (
          <p className="font-mono text-xs text-[#D8B888] bg-[#14110E]/85 px-3 py-1 rounded-full border border-[#3A3026]">
            {hoverLabel}
          </p>
        )}
        <button
          type="button"
          onClick={triggerEnter}
          className="pointer-events-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2447E5] hover:bg-[#1E3CC7] text-white text-xs sm:text-sm font-medium shadow-lg transition-transform active:scale-95 cursor-pointer"
        >
          {lang === "id" ? "Buka Portofolio Ziyad" : "Open Ziyad's Portfolio"}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <TapePlayer
        isOpen={tapeOpen}
        lang={lang}
        onClose={() => setTapeOpen(false)}
      />
    </motion.div>
  );
}
