"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Disc3,
  ExternalLink,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { Language } from "@/types/portfolio";
import { TRACK_LIST, useMusic } from "./MusicContext";

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

interface TapePlayerProps {
  isOpen: boolean;
  lang: Language;
  onClose: () => void;
}

export function TapePlayer({ isOpen, lang, onClose }: TapePlayerProps) {
  const {
    trackIndex,
    currentTrack,
    isPlaying,
    volume,
    currentTime,
    duration,
    togglePlay,
    nextTrack,
    prevTrack,
    selectTrack,
    setVolume,
    seekTo,
  } = useMusic();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.96 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-20 sm:bottom-16 right-3 sm:right-6 z-50 w-[min(335px,calc(100vw-24px))] rounded-xl bg-[#1E1A16]/95 border border-[#463B30] text-[#F3EFE6] shadow-[0_24px_60px_rgba(0,0,0,0.75)] p-4 backdrop-blur-md"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#3A3026] pb-2.5">
            <div className="flex items-center gap-2">
              <Disc3
                className={`w-4 h-4 text-[#D8B888] ${
                  isPlaying ? "animate-spin" : ""
                }`}
                style={{ animationDuration: "3.5s" }}
              />
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#D8B888]">
                Walkman · 90s / Sal Priadi
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close tape player"
              className="p-1 rounded hover:bg-[#2F271F] text-[#A89F91] hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Cassette Visual Window */}
          <div className="mt-3 p-3 rounded-lg bg-[#14110E] border border-[#322920]">
            <div className="flex items-center justify-between text-[10px] font-mono text-[#A89F91] mb-1">
              <span>SIDE A</span>
              <span>{currentTrack.category}</span>
            </div>
            <p className="font-display text-base font-medium text-white truncate">
              {currentTrack.title}
            </p>
            <p className="text-xs text-[#D8B888] truncate mt-0.5">
              {currentTrack.artist}
            </p>

            {/* Spinning Reels */}
            <div className="mt-3 flex items-center justify-center gap-8 py-1.5 rounded bg-[#1E1914] border border-[#2C241C]">
              <div
                className={`w-6 h-6 rounded-full border-2 border-dashed border-[#D8B888]/70 ${
                  isPlaying ? "animate-spin" : ""
                }`}
                style={{ animationDuration: "2.4s" }}
              />
              <div className="w-12 h-1.5 rounded-full bg-[#3A3026]" />
              <div
                className={`w-6 h-6 rounded-full border-2 border-dashed border-[#D8B888]/70 ${
                  isPlaying ? "animate-spin" : ""
                }`}
                style={{ animationDuration: "2.4s" }}
              />
            </div>

            {/* Playback Seekbar (Minute / Second Scrubber) */}
            <div className="mt-3 space-y-1">
              <input
                type="range"
                min={0}
                max={duration}
                value={currentTime}
                onChange={(e) => seekTo(Number(e.target.value))}
                aria-label="Seek playback position"
                className="w-full h-1.5 accent-[#D8B888] cursor-pointer"
              />
              <div className="flex items-center justify-between font-mono text-[10px] text-[#A89F91]">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="mt-3.5 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={prevTrack}
                aria-label="Previous track"
                className="p-2 rounded-lg bg-[#2A231C] hover:bg-[#3A3026] text-[#F3EFE6] transition-colors cursor-pointer"
              >
                <SkipBack className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause" : "Play"}
                className="p-2.5 rounded-lg bg-[#D8B888] hover:bg-[#E5C89B] text-[#181512] transition-colors cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
              </button>
              <button
                type="button"
                onClick={nextTrack}
                aria-label="Next track"
                className="p-2 rounded-lg bg-[#2A231C] hover:bg-[#3A3026] text-[#F3EFE6] transition-colors cursor-pointer"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>

            {/* Volume Slider */}
            <div className="flex items-center gap-2 w-28">
              <button
                type="button"
                onClick={() => setVolume(volume > 0 ? 0 : 65)}
                aria-label="Mute or unmute"
                className="text-[#A89F91] hover:text-white cursor-pointer"
              >
                {volume === 0 ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                aria-label="Volume"
                className="w-full accent-[#D8B888] cursor-pointer"
              />
            </div>
          </div>

          {/* Tracklist Selector */}
          <div className="mt-3 pt-2.5 border-t border-[#3A3026] space-y-1 max-h-28 overflow-y-auto os-scroll">
            {TRACK_LIST.map((track, idx) => (
              <button
                key={track.id}
                type="button"
                onClick={() => selectTrack(idx)}
                className={`w-full px-2 py-1 rounded text-left flex items-center justify-between text-[11px] transition-colors cursor-pointer ${
                  idx === trackIndex
                    ? "bg-[#2E261E] text-[#D8B888] font-semibold"
                    : "text-[#A89F91] hover:text-white"
                }`}
              >
                <span className="truncate">{track.title}</span>
                <span className="flex items-center gap-2 shrink-0 ml-2">
                  <a
                    href={track.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    title="Open on YouTube"
                    className="text-[#93A8FF] hover:underline inline-flex items-center gap-0.5 font-mono text-[9px]"
                  >
                    YT
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                  <span className="font-mono text-[9px]">
                    {track.category}
                  </span>
                </span>
              </button>
            ))}
          </div>
          <p className="mt-2 font-mono text-[9px] text-[#8E8578] text-center">
            {lang === "id"
              ? "Tetap berputar saat masuk ke ZiyadOS"
              : "Keeps playing when entering ZiyadOS"}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
