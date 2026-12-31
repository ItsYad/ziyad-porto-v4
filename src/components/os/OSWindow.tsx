"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Maximize2, Minus, X } from "lucide-react";
import { Language } from "@/types/portfolio";
import { WindowConfig, WindowId, WindowRuntimeState } from "./osTypes";

interface OSWindowProps {
  config: WindowConfig;
  runtime: WindowRuntimeState;
  isActive: boolean;
  lang: Language;
  dragConstraintsRef: React.RefObject<HTMLDivElement | null>;
  onFocus: (id: WindowId) => void;
  onClose: (id: WindowId) => void;
  onMinimize: (id: WindowId) => void;
  onToggleMaximize: (id: WindowId) => void;
  children: React.ReactNode;
}

export function OSWindow({
  config,
  runtime,
  isActive,
  lang,
  dragConstraintsRef,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  children,
}: OSWindowProps) {
  const windowRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  if (!runtime.isOpen || runtime.isMinimized) return null;

  const fullScreenMobileOrMax = isMobile || runtime.isMaximized;

  return (
    <motion.section
      ref={windowRef}
      aria-label={config.title[lang]}
      drag={!fullScreenMobileOrMax}
      dragConstraints={dragConstraintsRef}
      dragElastic={0.04}
      dragMomentum={false}
      onPointerDown={() => onFocus(config.id)}
      initial={{ opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 8 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      style={{
        zIndex: runtime.zIndex,
        ...(fullScreenMobileOrMax
          ? {
              top: 8,
              left: 8,
              right: 8,
              bottom: 84,
              width: "auto",
              height: "auto",
            }
          : {
              top: config.defaultPosition.y,
              left: config.defaultPosition.x,
              width: `min(${config.defaultSize.width}px, calc(100vw - 32px))`,
              height: `min(${config.defaultSize.height}px, calc(100vh - 150px))`,
            }),
      }}
      className={`
        absolute flex flex-col rounded-xl overflow-hidden
        bg-[var(--surface)] text-[var(--text-primary)]
        border transition-colors duration-150
        ${
          isActive
            ? "border-[var(--accent)] shadow-[0_24px_60px_rgba(0,0,0,0.22)]"
            : "border-[var(--border)] shadow-[0_12px_32px_rgba(0,0,0,0.12)]"
        }
      `}
    >
      {/* macOS-style Window Title Bar with Traffic Lights */}
      <div
        onDoubleClick={() => onToggleMaximize(config.id)}
        className={`
          relative flex items-center justify-between px-3.5 py-2.5 select-none
          border-b border-[var(--border-subtle)]
          ${runtime.isMaximized ? "cursor-default" : "cursor-grab active:cursor-grabbing"}
          bg-[var(--bg)]/80
        `}
      >
        {/* Left Traffic Lights with macOS Hover Icons */}
        <div
          className="group/lights flex items-center gap-2 z-10"
          onPointerDown={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => onClose(config.id)}
            aria-label="Close window"
            className="w-3.5 h-3.5 rounded-full bg-[#FF5F56] hover:brightness-95 border border-black/15 flex items-center justify-center cursor-pointer"
          >
            <X className="w-2 h-2 text-black/75 opacity-60 group-hover/lights:opacity-100 transition-opacity" />
          </button>
          <button
            type="button"
            onClick={() => onMinimize(config.id)}
            aria-label="Minimize window"
            className="w-3.5 h-3.5 rounded-full bg-[#FFBD2E] hover:brightness-95 border border-black/15 flex items-center justify-center cursor-pointer"
          >
            <Minus className="w-2 h-2 text-black/75 opacity-60 group-hover/lights:opacity-100 transition-opacity" />
          </button>
          <button
            type="button"
            onClick={() => onToggleMaximize(config.id)}
            aria-label={runtime.isMaximized ? "Restore window" : "Maximize window"}
            className="w-3.5 h-3.5 rounded-full bg-[#27C93F] hover:brightness-95 border border-black/15 flex items-center justify-center cursor-pointer"
          >
            <Maximize2 className="w-2 h-2 text-black/75 opacity-60 group-hover/lights:opacity-100 transition-opacity" />
          </button>
        </div>

        {/* Centered Title */}
        <div className="absolute inset-x-0 text-center pointer-events-none px-20">
          <span className="font-mono text-xs font-semibold tracking-tight text-[var(--text-primary)]">
            {config.fileName}
          </span>
          <span className="hidden sm:inline text-xs text-[var(--text-secondary)]">
            {" "}— {config.title[lang]}
          </span>
        </div>

        <span className="font-mono text-[10px] text-[var(--accent)]">
          {config.code}
        </span>
      </div>

      {/* Window Content */}
      <div className="flex-1 overflow-y-auto os-scroll p-5 sm:p-7">
        {children}
      </div>
    </motion.section>
  );
}
