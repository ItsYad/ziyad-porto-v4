"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, FileText } from "lucide-react";
import { profileData } from "@/data/profile";
import { Language } from "@/types/portfolio";
import { asset } from "@/lib/assetPath";

interface ContactAppProps {
  lang: Language;
}

export function ContactApp({ lang }: ContactAppProps) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
          {lang === "id" ? "Kontak Langsung" : "Direct Channels"}
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold mt-1">
          {lang === "id"
            ? "Terbuka untuk kolaborasi, proyek, & diskusi bisnis."
            : "Open to collaborations, engineering projects, & venture talks."}
        </h2>
      </div>

      {/* Email Copy Box */}
      <div className="p-4 rounded-lg border border-[var(--border)] bg-[var(--bg)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="font-mono text-[11px] text-[var(--text-secondary)] block">
            EMAIL
          </span>
          <a
            href={`mailto:${profileData.email}`}
            className="font-mono text-sm font-medium text-[var(--accent)] hover:underline"
          >
            {profileData.email}
          </a>
        </div>
        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-xs font-medium cursor-pointer self-start sm:self-auto"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              {lang === "id" ? "Tersalin" : "Copied"}
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              {lang === "id" ? "Salin Email" : "Copy Email"}
            </>
          )}
        </button>
      </div>

      {/* Links Table */}
      <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
        <a
          href={profileData.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="py-3.5 flex items-center justify-between hover:text-[var(--accent)] transition-colors"
        >
          <div>
            <span className="font-mono text-[11px] text-[var(--text-secondary)] block">
              GITHUB
            </span>
            <span className="text-sm font-medium">@{profileData.githubHandle}</span>
          </div>
          <ExternalLink className="w-4 h-4 text-[var(--text-secondary)]" />
        </a>

        <a
          href={profileData.linktreeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="py-3.5 flex items-center justify-between hover:text-[var(--accent)] transition-colors"
        >
          <div>
            <span className="font-mono text-[11px] text-[var(--text-secondary)] block">
              LINKTREE
            </span>
            <span className="text-sm font-medium">linktr.ee/ZiyadRaziq</span>
          </div>
          <ExternalLink className="w-4 h-4 text-[var(--text-secondary)]" />
        </a>

        <a
          href={profileData.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="py-3.5 flex items-center justify-between hover:text-[var(--accent)] transition-colors"
        >
          <div>
            <span className="font-mono text-[11px] text-[var(--text-secondary)] block">
              LINKEDIN
            </span>
            <span className="text-sm font-medium">Ziyad Raziq Lahitidra Afey</span>
          </div>
          <ExternalLink className="w-4 h-4 text-[var(--text-secondary)]" />
        </a>

        <a
          href={profileData.phoneHref}
          className="py-3.5 flex items-center justify-between hover:text-[var(--accent)] transition-colors"
        >
          <div>
            <span className="font-mono text-[11px] text-[var(--text-secondary)] block">
              WHATSAPP / PHONE
            </span>
            <span className="text-sm font-medium">{profileData.phoneDisplay}</span>
          </div>
          <ExternalLink className="w-4 h-4 text-[var(--text-secondary)]" />
        </a>

        <a
          href={asset("/CV_Ziyad_Raziq.pdf")}
          target="_blank"
          rel="noopener noreferrer"
          className="py-3.5 flex items-center justify-between hover:text-[var(--accent)] transition-colors"
        >
          <div>
            <span className="font-mono text-[11px] text-[var(--text-secondary)] block">
              CURRICULUM VITAE
            </span>
            <span className="text-sm font-medium">CV_Ziyad_Raziq.pdf</span>
          </div>
          <FileText className="w-4 h-4 text-[var(--accent)]" />
        </a>
      </div>
    </div>
  );
}
