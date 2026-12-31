"use client";

import { useState } from "react";
import { X } from "lucide-react";
import {
  documentationCategories,
  documentationCollections,
} from "@/data/documentation";
import { DocumentationCategoryId, Language } from "@/types/portfolio";
import { asset } from "@/lib/assetPath";

interface GalleryAppProps {
  lang: Language;
}

export function GalleryApp({ lang }: GalleryAppProps) {
  const [category, setCategory] = useState<DocumentationCategoryId>("all");
  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(
    null
  );

  const filtered =
    category === "all"
      ? documentationCollections
      : documentationCollections.filter((c) => c.category === category);

  return (
    <div className="space-y-6">
      {/* Activity Documentation Filter */}
      <div className="flex flex-wrap gap-1.5 pb-4 border-b border-[var(--border-subtle)]">
        {documentationCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setCategory(cat.id)}
            className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
              category === cat.id
                ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                : "bg-[var(--bg)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
            }`}
          >
            {cat.label[lang]}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {filtered.map((col) => (
          <div
            key={col.id}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg)] overflow-hidden"
          >
            <button
              type="button"
              onClick={() =>
                setLightbox({
                  src: col.coverImage,
                  caption: `${col.title[lang]} — ${col.summary[lang]}`,
                })
              }
              className="w-full h-44 overflow-hidden bg-[var(--surface-muted)] block cursor-pointer group"
            >
              <img
                src={asset(col.coverImage)}
                alt={col.title[lang]}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </button>
            <div className="p-4">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
                {col.number} · {col.period[lang]}
              </span>
              <h3 className="font-display text-lg font-medium mt-0.5 leading-snug">
                {col.title[lang]}
              </h3>
              <p className="text-xs text-[var(--text-secondary)] mt-1.5 line-clamp-2">
                {col.summary[lang]}
              </p>
            </div>
          </div>
        ))}
      </div>

      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[var(--surface)] border border-[var(--border)] rounded-xl max-w-2xl w-full p-4 relative"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 p-1.5 rounded-md bg-[var(--bg)] hover:bg-[var(--surface-muted)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={asset(lightbox.src)}
              alt={lightbox.caption}
              className="w-full max-h-[70vh] object-contain rounded bg-[var(--bg)]"
            />
            <p className="text-xs text-[var(--text-secondary)] mt-3 text-center">
              {lightbox.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
