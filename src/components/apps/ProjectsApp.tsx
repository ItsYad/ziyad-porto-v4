"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { projectCategories, projectsData } from "@/data/projects";
import { Language, ProjectCategoryId, ProjectItem } from "@/types/portfolio";
import { asset } from "@/lib/assetPath";

interface ProjectsAppProps {
  lang: Language;
}

export function ProjectsApp({ lang }: ProjectsAppProps) {
  const [category, setCategory] = useState<ProjectCategoryId>("all");
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [shotIdx, setShotIdx] = useState(0);

  const filtered =
    category === "all"
      ? projectsData
      : projectsData.filter((p) => p.category === category);

  if (selected) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18 }}
        className="space-y-6"
      >
        <button
          type="button"
          onClick={() => setSelected(null)}
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent)] hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {lang === "id" ? "Kembali ke daftar proyek" : "Back to projects"}
        </button>

        {selected.screenshots && selected.screenshots.length > 0 && (() => {
          const shots = selected.screenshots;
          const safeIdx = shotIdx % shots.length;
          const activeShot = shots[safeIdx];
          return (
            <div className="rounded-lg overflow-hidden border border-[var(--border)] bg-[var(--surface-muted)]">
              <div className="max-h-72 overflow-hidden">
                <img
                  src={asset(activeShot.src)}
                  alt={activeShot.caption[lang]}
                  className="w-full h-full object-contain bg-black/10"
                />
              </div>
              <div className="flex items-center justify-between gap-2 px-3 py-2 border-t border-[var(--border-subtle)] bg-[var(--bg)]">
                <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                  {activeShot.caption[lang]}
                </p>
                {shots.length > 1 && (
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => setShotIdx((safeIdx - 1 + shots.length) % shots.length)}
                      aria-label="Previous screenshot"
                      className="p-1 rounded border border-[var(--border-subtle)] hover:border-[var(--accent)] cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono text-[11px]">
                      {safeIdx + 1}/{shots.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => setShotIdx((safeIdx + 1) % shots.length)}
                      aria-label="Next screenshot"
                      className="p-1 rounded border border-[var(--border-subtle)] hover:border-[var(--accent)] cursor-pointer"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })()}

        <div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--accent)]">
            <span>#{selected.number}</span>
            <span>·</span>
            <span>{selected.categoryLabel[lang]}</span>
            {selected.projectType && (
              <>
                <span>·</span>
                <span className="text-[var(--text-secondary)]">
                  {selected.projectType[lang]}
                </span>
              </>
            )}
            {selected.context && (
              <>
                <span>·</span>
                <span className="text-[var(--text-secondary)]">
                  {selected.context[lang]}
                </span>
              </>
            )}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold mt-1">
            {selected.title[lang]}
          </h2>
          {selected.role && (
            <p className="font-mono text-xs text-[var(--text-secondary)] mt-1">
              {selected.role[lang]}
            </p>
          )}
          <p className="text-sm text-[var(--text-secondary)] mt-3 leading-relaxed">
            {selected.concept[lang]}
          </p>
          {selected.technicalHighlight && (
            <p className="text-xs text-[var(--text-primary)] border-l-2 border-[var(--accent)] pl-3 mt-3">
              {selected.technicalHighlight[lang]}
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {selected.technologies.map((tech) => (
            <span
              key={tech}
              className="font-mono text-[11px] px-2.5 py-1 rounded border border-[var(--border-subtle)] bg-[var(--bg)]"
            >
              {tech}
            </span>
          ))}
        </div>

        {selected.features && selected.features[lang].length > 0 && (
          <div className="space-y-2">
            <h3 className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-secondary)]">
              {lang === "id" ? "Fitur & Kontribusi" : "Key Features & Contributions"}
            </h3>
            <ul className="space-y-1.5 text-sm text-[var(--text-secondary)] list-disc pl-5">
              {selected.features[lang].map((feat, i) => (
                <li key={i}>{feat}</li>
              ))}
            </ul>
          </div>
        )}

        {selected.architectureNotes && (
          <div className="p-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg)] text-xs leading-relaxed text-[var(--text-secondary)]">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-primary)] block mb-1">
              {lang === "id" ? "Catatan Arsitektur" : "Architecture Notes"}
            </span>
            {selected.architectureNotes[lang]}
          </div>
        )}

        {selected.endpointsOrModules && selected.endpointsOrModules.length > 0 && (
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-secondary)] mb-2">
              {lang === "id" ? "Endpoint / Modul" : "Endpoints / Modules"}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {selected.endpointsOrModules.map((ep) => (
                <code
                  key={ep}
                  className="font-mono text-[11px] px-2 py-1 rounded bg-[var(--surface-muted)] text-[var(--text-primary)]"
                >
                  {ep}
                </code>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-3 pt-2">
          {selected.repoUrl && (
            <a
              href={selected.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-medium hover:opacity-90 transition-opacity"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              GitHub Repository
            </a>
          )}
          {selected.demoUrl && (
            <a
              href={selected.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-[var(--border)] hover:border-[var(--accent)] text-xs font-medium transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live Demo
            </a>
          )}
        </div>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Category Filter */}
      <div className="flex flex-wrap gap-1.5 pb-4 border-b border-[var(--border-subtle)]">
        {projectCategories.map((cat) => {
          const active = category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                  : "bg-[var(--bg)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)]"
              }`}
            >
              {cat.label[lang]}
            </button>
          );
        })}
      </div>

      {/* Editorial Index List (Anti-Slop: clean structured rows instead of repetitive identical cards) */}
      <div className="divide-y divide-[var(--border-subtle)]">
        {filtered.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => {
              setShotIdx(0);
              setSelected(project);
            }}
            className="w-full py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left group hover:bg-[var(--bg)]/60 px-2 -mx-2 rounded-md transition-colors cursor-pointer"
          >
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--text-secondary)]">
                <span className="text-[var(--accent)]">{project.number}</span>
                <span>·</span>
                <span>{project.categoryLabel[lang]}</span>
                {project.screenshots && project.screenshots.length > 0 && (
                  <span className="px-1.5 py-0.5 rounded bg-[var(--surface-muted)] text-[10px]">
                    {project.screenshots.length} {lang === "id" ? "Screenshot" : "Screenshots"}
                  </span>
                )}
                {project.repoUrl && (
                  <span className="px-1.5 py-0.5 rounded bg-[var(--surface-muted)] text-[10px]">
                    GitHub
                  </span>
                )}
                {project.demoUrl && (
                  <span className="px-1.5 py-0.5 rounded bg-[var(--accent)]/15 text-[var(--accent)] text-[10px]">
                    Live Web
                  </span>
                )}
              </div>
              <h3 className="font-display text-xl font-medium mt-0.5 group-hover:text-[var(--accent)] transition-colors">
                {project.title[lang]}
              </h3>
              <p className="text-xs text-[var(--text-secondary)] mt-1 line-clamp-2 max-w-xl">
                {project.concept[lang]}
              </p>
            </div>

            <div className="flex flex-wrap sm:justify-end gap-1.5 shrink-0 sm:max-w-[200px]">
              {project.technologies.slice(0, 3).map((t) => (
                <span
                  key={t}
                  className="font-mono text-[10px] px-2 py-0.5 rounded bg-[var(--surface-muted)] text-[var(--text-secondary)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
