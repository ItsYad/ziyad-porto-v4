"use client";

import { entrepreneurshipVentures, majorExperiences } from "@/data/experiences";
import { Language } from "@/types/portfolio";
import { asset } from "@/lib/assetPath";

interface LeadershipAppProps {
  lang: Language;
}

export function LeadershipApp({ lang }: LeadershipAppProps) {
  return (
    <div className="space-y-8">
      {/* Major Leadership Roles */}
      <div>
        <h3 className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-secondary)] mb-4">
          {lang === "id"
            ? "Peran Kepemimpinan & Organisasi"
            : "Leadership & Organizational Roles"}
        </h3>
        <div className="space-y-6">
          {majorExperiences.map((exp) => (
            <article
              key={exp.id}
              className="pb-6 border-b border-[var(--border-subtle)] last:border-b-0"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <h4 className="font-display text-xl font-semibold">
                    {exp.organization}
                  </h4>
                  <p className="text-sm font-medium text-[var(--accent)]">
                    {exp.position[lang]}
                  </p>
                </div>
                <span className="font-mono text-xs text-[var(--text-secondary)] shrink-0">
                  {exp.period[lang]}
                </span>
              </div>

              <p className="text-sm text-[var(--text-secondary)] mt-2.5 leading-relaxed">
                {exp.description[lang]}
              </p>

              <ul className="mt-3 space-y-1 text-xs text-[var(--text-secondary)] list-disc pl-5">
                {exp.details[lang].map((d, idx) => (
                  <li key={idx}>{d}</li>
                ))}
              </ul>

              {exp.imagePath && (
                <div className="mt-4 flex gap-3 overflow-x-auto os-scroll pb-1">
                  {(exp.imagePaths ?? [{ src: exp.imagePath, caption: exp.position }]).map(
                    (img) => (
                      <div
                        key={img.src}
                        className="w-40 h-24 rounded-md overflow-hidden border border-[var(--border-subtle)] shrink-0 bg-[var(--surface-muted)]"
                      >
                        <img
                          src={asset(img.src)}
                          alt={img.caption[lang]}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>

      {/* Entrepreneurship Ventures */}
      <div>
        <h3 className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-secondary)] mb-4">
          {lang === "id"
            ? "Inisiatif Bisnis & Kewirausahaan"
            : "Business & Entrepreneurship Ventures"}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {entrepreneurshipVentures.map((v) => (
            <div
              key={v.id}
              className="p-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg)]"
            >
              <span className="font-mono text-[11px] text-[var(--accent)]">
                {v.period[lang]} · {v.organization}
              </span>
              <h4 className="font-display text-lg font-medium mt-1">
                {v.title[lang]}
              </h4>
              <p className="text-xs text-[var(--text-secondary)] mt-2 leading-relaxed">
                {v.summary[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
