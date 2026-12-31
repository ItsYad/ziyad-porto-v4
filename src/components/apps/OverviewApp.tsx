"use client";

import { ArrowUpRight, FileText } from "lucide-react";
import { profileData } from "@/data/profile";
import { Language } from "@/types/portfolio";
import { WindowId } from "../os/osTypes";
import { asset } from "@/lib/assetPath";

interface OverviewAppProps {
  lang: Language;
  onOpenWindow: (id: WindowId) => void;
}

export function OverviewApp({ lang, onOpenWindow }: OverviewAppProps) {
  return (
    <div className="space-y-8">
      {/* Top Editorial Header */}
      <div className="flex flex-col sm:flex-row gap-6 items-start border-b border-[var(--border-subtle)] pb-7">
        <div className="w-24 h-28 sm:w-28 sm:h-36 rounded-lg overflow-hidden border border-[var(--border)] shrink-0 bg-[var(--surface-muted)]">
          <img
            src={asset("/images/profile/about-editorial.jpg")}
            alt={profileData.fullName}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1 min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
            {lang === "id" ? "Profil · Surabaya, Indonesia" : "Profile · Surabaya, Indonesia"}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mt-1 leading-[1.1]">
            {profileData.fullName}
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-2.5 leading-relaxed">
            {profileData.roleTagline[lang]}
          </p>

          <div className="flex flex-wrap gap-2.5 mt-4">
            <button
              type="button"
              onClick={() => onOpenWindow("projects")}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-medium hover:opacity-90 transition-opacity cursor-pointer"
            >
              {lang === "id" ? "Buka Projects.app" : "Open Projects.app"}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onOpenWindow("leadership")}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md border border-[var(--border)] hover:border-[var(--accent)] text-xs font-medium transition-colors cursor-pointer"
            >
              {lang === "id" ? "Lihat Kepemimpinan" : "View Leadership"}
            </button>
            <a
              href={asset("/CV_Ziyad_Raziq.pdf")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md border border-[var(--border)] hover:border-[var(--accent)] text-xs font-medium transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-[var(--accent)]" />
              CV (PDF)
            </a>
          </div>
        </div>
      </div>

      {/* Three Pillars — Clean Editorial Grid */}
      <div>
        <h3 className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-secondary)] mb-4">
          {lang === "id" ? "Tiga Pilar Fokus" : "Core Focus Pillars"}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {profileData.brandPillars.map((pillar) => (
            <div
              key={pillar.id}
              className="p-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg)]"
            >
              <span className="font-mono text-[11px] text-[var(--accent)] font-semibold">
                {pillar.number}
              </span>
              <h4 className="font-display text-lg font-medium mt-1 leading-snug">
                {pillar.title[lang]}
              </h4>
              <p className="text-xs text-[var(--text-secondary)] mt-2 leading-relaxed">
                {pillar.description[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Identity Timeline */}
      <div>
        <h3 className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-secondary)] mb-3">
          {lang === "id" ? "Ringkasan Perjalanan" : "Trajectory Summary"}
        </h3>
        <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
          {profileData.identityTimeline.map((row) => (
            <div
              key={row.label.en}
              className="py-3 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6"
            >
              <span className="font-mono text-[11px] text-[var(--text-secondary)] w-44 shrink-0">
                {row.label[lang]}
              </span>
              <span className="text-sm font-medium">{row.value[lang]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
