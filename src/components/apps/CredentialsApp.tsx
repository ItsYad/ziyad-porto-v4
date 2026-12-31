"use client";

import { useState } from "react";
import { FileText, X } from "lucide-react";
import {
  achievementsData,
  certificateCategories,
  certificatesData,
} from "@/data/achievements";
import {
  CertificateCategoryId,
  CertificateItem,
  Language,
} from "@/types/portfolio";
import { asset } from "@/lib/assetPath";

interface CredentialsAppProps {
  lang: Language;
}

export function CredentialsApp({ lang }: CredentialsAppProps) {
  const [subTab, setSubTab] = useState<"awards" | "certificates">("awards");
  const [certCategory, setCertCategory] = useState<CertificateCategoryId>("all");
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);

  const filteredCerts =
    certCategory === "all"
      ? certificatesData
      : certificatesData.filter((c) => c.category === certCategory);

  return (
    <div className="space-y-6">
      {/* Sub-tabs */}
      <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] pb-4">
        <button
          type="button"
          onClick={() => setSubTab("awards")}
          className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
            subTab === "awards"
              ? "bg-[var(--accent)] text-[var(--accent-ink)]"
              : "bg-[var(--bg)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
          }`}
        >
          {lang === "id"
            ? `Penghargaan (${achievementsData.length})`
            : `Awards (${achievementsData.length})`}
        </button>
        <button
          type="button"
          onClick={() => setSubTab("certificates")}
          className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
            subTab === "certificates"
              ? "bg-[var(--accent)] text-[var(--accent-ink)]"
              : "bg-[var(--bg)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
          }`}
        >
          {lang === "id"
            ? `Sertifikat (${certificatesData.length})`
            : `Certificates (${certificatesData.length})`}
        </button>
      </div>

      {subTab === "awards" && (
        <div className="space-y-5">
          {achievementsData.map((award) => (
            <div
              key={award.id}
              className="flex flex-col sm:flex-row gap-4 p-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg)]"
            >
              {award.imagePath && (
                <div className="w-full sm:w-40 h-28 rounded overflow-hidden border border-[var(--border-subtle)] shrink-0 bg-[var(--surface-muted)]">
                  <img
                    src={asset(award.imagePath)}
                    alt={award.title[lang]}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="min-w-0">
                <span className="font-mono text-[11px] text-[var(--accent)]">
                  {award.number} · {award.issuer}
                </span>
                <h3 className="font-display text-lg font-semibold mt-0.5">
                  {award.title[lang]}
                </h3>
                <p className="font-mono text-[11px] text-[var(--text-secondary)] mt-0.5">
                  {award.dateOrYear[lang]}
                </p>
                <p className="text-xs text-[var(--text-secondary)] mt-2 leading-relaxed">
                  {award.detail[lang]}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {subTab === "certificates" && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-1.5">
            {certificateCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCertCategory(cat.id)}
                className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors cursor-pointer ${
                  certCategory === cat.id
                    ? "bg-[var(--text-primary)] text-[var(--bg)]"
                    : "bg-[var(--bg)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                }`}
              >
                {cat.label[lang]}
              </button>
            ))}
          </div>

          <div className="divide-y divide-[var(--border-subtle)]">
            {filteredCerts.map((cert) => (
              <div
                key={cert.id}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <span className="font-mono text-[11px] text-[var(--accent)]">
                    {cert.number} · {cert.issuer} · {cert.date[lang]}
                  </span>
                  <h4 className="font-display text-base font-medium mt-0.5">
                    {cert.title[lang]}
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                    {cert.role[lang]}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    className="px-3 py-1.5 rounded border border-[var(--border)] hover:border-[var(--accent)] text-xs font-medium transition-colors cursor-pointer"
                  >
                    {lang === "id" ? "Lihat" : "Preview"}
                  </button>
                  {cert.pdfPath && (
                    <a
                      href={asset(cert.pdfPath)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-medium hover:opacity-90"
                    >
                      <FileText className="w-3 h-3" />
                      PDF
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Inline Certificate Preview Overlay */}
      {previewCert && (
        <div
          onClick={() => setPreviewCert(null)}
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[var(--surface)] text-[var(--text-primary)] border border-[var(--border)] rounded-xl max-w-lg w-full p-5 relative"
          >
            <button
              type="button"
              onClick={() => setPreviewCert(null)}
              aria-label="Close certificate preview"
              className="absolute top-3 right-3 p-1.5 rounded-md hover:bg-[var(--surface-muted)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={asset(previewCert.imagePath)}
              alt={previewCert.title[lang]}
              className="w-full max-h-72 object-contain rounded border border-[var(--border-subtle)] bg-[var(--bg)] mb-4"
            />
            <h4 className="font-display text-lg font-semibold">
              {previewCert.title[lang]}
            </h4>
            <p className="font-mono text-[11px] text-[var(--accent)] mt-1">
              {previewCert.issuer} · {previewCert.credentialNumber}
            </p>
            <p className="text-xs text-[var(--text-secondary)] mt-2 leading-relaxed">
              {previewCert.summary[lang]}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
