"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Language } from "@/types/portfolio";
import { asset } from "@/lib/assetPath";

interface WallSticker {
  id: string;
  label: string;
  title: { id: string; en: string };
  detail: { id: string; en: string };
  image?: string;
  styleClass: string;
  type: "polaroid" | "poster" | "sticker" | "badge";
}

const WALL_ITEMS: WallSticker[] = [
  {
    id: "hmtc-sticker",
    label: "HMTC · ITS",
    title: {
      id: "Himpunan Mahasiswa Teknik Computer-Informatika (HMTC)",
      en: "Informatics Student Association (HMTC ITS)",
    },
    detail: {
      id: "Kepala Biro Research & Development EDD HMTC ITS (2025–2026). Terpilih sebagai Best Kabiro dengan capaian kinerja 96,25%.",
      en: "Head of R&D Bureau, EDD HMTC ITS (2025–2026). Awarded Best Kabiro with a 96.25% performance score.",
    },
    styleClass: "left-3 sm:left-8 top-14 -rotate-6 w-28 sm:w-36",
    type: "poster",
  },
  {
    id: "lapola-polaroid",
    label: "lapola.id",
    title: {
      id: "Lapola.id — Usaha Polaroid Sejak 2019",
      en: "Lapola.id — Polaroid Venture Since 2019",
    },
    detail: {
      id: "Dirintis sejak kelas 10 SMA di Batam dan diliput oleh Apresiasi Bisnis BEM FTEIC ITS serta Buletin HMTC.",
      en: "Founded in high school (2019) and featured by BEM FTEIC ITS Business Appreciation & HMTC Bulletin.",
    },
    image: "/images/documentation/lapola-fteic-1.jpg",
    styleClass: "hidden sm:block sm:left-44 top-24 rotate-6 w-24",
    type: "polaroid",
  },
  {
    id: "best-kabiro-polaroid",
    label: "96.25%",
    title: {
      id: "Best Kabiro HMTC Appreciation",
      en: "Best Kabiro HMTC Appreciation",
    },
    detail: {
      id: "Penghargaan resmi dari Biro Personalia HMTC ITS atas kepemimpinan dan eksekusi program di Departemen EDD.",
      en: "Official recognition from HMTC ITS Personalia Bureau for leadership and program execution in EDD.",
    },
    image: "/images/documentation/best-kabiro-ziyad.webp",
    styleClass: "hidden md:block left-52 top-14 rotate-3 w-22",
    type: "polaroid",
  },
  {
    id: "rpl-badge",
    label: "RPL · 505324",
    title: {
      id: "Rekayasa Perangkat Lunak ITS",
      en: "Software Engineering ITS",
    },
    detail: {
      id: "Mahasiswa S1 Rekayasa Perangkat Lunak FTEIC ITS Surabaya, fokus pada Clean Architecture, Backend Go/Python, dan Full-Stack Web.",
      en: "Undergraduate Software Engineering student at FTEIC ITS Surabaya, focusing on Clean Architecture, Go/Python backends, and Full-Stack Web.",
    },
    styleClass: "right-3 sm:right-8 top-14 rotate-3 w-28 sm:w-36",
    type: "badge",
  },
  {
    id: "edd-polaroid",
    label: "EDD Team",
    title: {
      id: "Tim Entrepreneurship Development Department",
      en: "Entrepreneurship Development Department Team",
    },
    detail: {
      id: "Bersama jajaran pengurus EDD HMTC ITS dan penyelenggaraan TCatalyst 2026 sebagai Project Officer & Pemateri Business.",
      en: "With EDD HMTC ITS board and organizing TCatalyst 2026 as Project Officer & Business Speaker.",
    },
    image: "/images/documentation/edd-hmtc-2.webp",
    styleClass: "hidden sm:block sm:right-48 top-24 -rotate-6 w-24",
    type: "polaroid",
  },
  {
    id: "seamo-sticker",
    label: "SEAMO GOLD",
    title: {
      id: "Gold Medal — SEAMO 2019 (Top 8%)",
      en: "Gold Medal — SEAMO 2019 (Top 8%)",
    },
    detail: {
      id: "Meraih Medali Emas pada Southeast Asian Mathematical Olympiad Paper D (Top 8% regional).",
      en: "Gold Medal recipient at the Southeast Asian Mathematical Olympiad Paper D (Top 8% regionally).",
    },
    styleClass: "hidden md:block right-14 top-52 -rotate-3 w-28",
    type: "sticker",
  },
];

interface WallItemsOverlayProps {
  lang: Language;
}

export function WallItemsOverlay({ lang }: WallItemsOverlayProps) {
  const [selected, setSelected] = useState<WallSticker | null>(null);

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
        {WALL_ITEMS.map((item) => {
          if (item.type === "polaroid" && item.image) {
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className={`pointer-events-auto absolute ${item.styleClass} bg-[#F5F0E6] p-1.5 pb-3.5 rounded-[2px] shadow-[0_12px_28px_rgba(0,0,0,0.55)] transition-transform duration-200 hover:scale-110 hover:rotate-0 hover:z-30 cursor-pointer text-left`}
              >
                <div className="w-full h-16 sm:h-20 overflow-hidden bg-[#221D18]">
                  <img
                    src={asset(item.image)}
                    alt={item.label}
                    className="w-full h-full object-cover sepia-[.12]"
                  />
                </div>
                <p className="font-mono text-[9px] text-[#2A241E] mt-1 text-center font-bold">
                  {item.label}
                </p>
              </button>
            );
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              className={`pointer-events-auto absolute ${item.styleClass} p-2.5 rounded-sm bg-[#211C17]/90 border border-[#463B30] text-left shadow-[0_10px_25px_rgba(0,0,0,0.5)] transition-transform duration-200 hover:scale-105 hover:rotate-0 hover:border-[#D8B888] cursor-pointer`}
            >
              <div className="flex items-center justify-between border-b border-[#3A3026] pb-1 mb-1">
                <span className="font-mono text-[10px] font-bold text-[#D8B888]">
                  {item.label}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#93A8FF]" />
              </div>
              <p className="text-[10px] text-[#E5DEC9] line-clamp-2 leading-snug">
                {item.title[lang]}
              </p>
            </button>
          );
        })}
      </div>

      {/* Selected Wall Item Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-xl bg-[#1E1A16] border border-[#463B30] text-[#F3EFE6] p-5 shadow-2xl relative"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close wall note"
                className="absolute top-3.5 right-3.5 p-1.5 rounded hover:bg-[#2E261E] text-[#A89F91] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {selected.image && (
                <div className="w-full h-48 rounded-lg overflow-hidden border border-[#3A3026] mb-4 bg-[#14110E]">
                  <img
                    src={asset(selected.image)}
                    alt={selected.title[lang]}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <span className="font-mono text-[10px] uppercase tracking-widest text-[#D8B888]">
                {selected.label}
              </span>
              <h3 className="font-display text-xl font-semibold mt-1">
                {selected.title[lang]}
              </h3>
              <p className="text-xs sm:text-sm text-[#D6CFC2] mt-2 leading-relaxed">
                {selected.detail[lang]}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
