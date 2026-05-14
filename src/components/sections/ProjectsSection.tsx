"use client";

import { motion } from "framer-motion";
import { BookOpen, ExternalLink, Github, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { PortfolioProject } from "@/content/projects";
import { projects } from "@/content/projects";

const easeOut = [0.22, 1, 0.36, 1] as const;

function stackPreview(project: PortfolioProject) {
  const parts = project.stack.slice(0, 3);
  const extra = project.stack.length > 3 ? ` · +${project.stack.length - 3}` : "";
  return `${parts.join(" · ")}${extra}`;
}

function ProjectVisual({ project, className }: { project: PortfolioProject; className?: string }) {
  const hash = useMemo(() => project.slug.split("").reduce((a, c) => a + c.charCodeAt(0), 0), [project.slug]);
  const hue = 210 + (hash % 22);

  return (
    <div className={`relative overflow-hidden bg-zinc-100 ${className ?? ""}`}>
      <div
        className="absolute inset-0 opacity-[0.92]"
        style={{
          background: `
            radial-gradient(120% 90% at 30% 25%, hsla(${hue}, 72%, 88%, 0.9), transparent 58%),
            radial-gradient(90% 70% at 85% 55%, hsla(${(hue + 32) % 360}, 58%, 90%, 0.65), transparent 52%),
            linear-gradient(160deg, #f4f4f5 0%, #ffffff 48%, #fafafa 100%)
          `,
        }}
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(rgba(24,24,27,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(24,24,27,0.035)_1px,transparent_1px)] bg-[size:14px_14px] opacity-40"
        aria-hidden
      />
      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-white/95 to-transparent" aria-hidden />
      <p className="sr-only">Aperçu visuel du projet {project.name}</p>
    </div>
  );
}

function CaseStudyModal({
  open,
  onClose,
  project,
}: {
  open: boolean;
  onClose: () => void;
  project: PortfolioProject | null;
}) {
  if (!open || !project) return null;
  const cs = project.caseStudy;

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center p-3 sm:items-center sm:p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.18 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby={`cs-title-${project.slug}`}
    >
      <button
        type="button"
        className="absolute inset-0 bg-zinc-900/30 backdrop-blur-[1px]"
        aria-label="Fermer la fenêtre"
        onClick={onClose}
      />
      <motion.div
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.22, ease: easeOut }}
        className="relative max-h-[85dvh] w-full max-w-lg overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-lg"
      >
        <div className="flex items-start justify-between gap-3 border-b border-zinc-100 px-4 py-3 sm:px-5 sm:py-4">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#2563eb]">Étude de cas</p>
            <h3 id={`cs-title-${project.slug}`} className="mt-1 text-base font-semibold tracking-tight text-zinc-900">
              {project.name}
            </h3>
          </div>
          <button
            type="button"
            className="kbd-focus inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-600 transition-colors hover:bg-zinc-50"
            onClick={onClose}
          >
            <X className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
          </button>
        </div>

        <div className="max-h-[min(68dvh,520px)] space-y-3 overflow-y-auto px-4 py-3 sm:px-5 sm:py-4">
          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Contexte</h4>
            <p className="mt-1 text-xs leading-relaxed text-zinc-700 sm:text-sm">{cs.context}</p>
          </div>
          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Problème</h4>
            <p className="mt-1 text-xs leading-relaxed text-zinc-700 sm:text-sm">{cs.problem}</p>
          </div>
          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Solution</h4>
            <p className="mt-1 text-xs leading-relaxed text-zinc-700 sm:text-sm">{cs.solution}</p>
          </div>
          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Technologies</h4>
            <ul className="mt-1.5 flex flex-wrap gap-1">
              {cs.technologies.map((t) => (
                <li key={t} className="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 text-[10px] text-zinc-700">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Résultats</h4>
            <p className="mt-1 text-xs leading-relaxed text-zinc-700 sm:text-sm">{cs.outcome}</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

const btnClass =
  "kbd-focus inline-flex min-h-[34px] flex-1 basis-0 items-center justify-center gap-1 rounded-md border border-zinc-200/90 bg-white px-2 py-1.5 text-[11px] font-medium leading-tight text-zinc-800 shadow-sm transition-colors duration-150 hover:border-zinc-300 hover:bg-zinc-50 sm:min-h-[36px] sm:text-xs";

const btnPrimary =
  "kbd-focus inline-flex min-h-[34px] flex-1 basis-0 items-center justify-center gap-1 rounded-md border border-blue-200/90 bg-blue-50 px-2 py-1.5 text-[11px] font-medium leading-tight text-blue-900 transition-colors duration-150 hover:bg-blue-100 sm:min-h-[36px] sm:text-xs";

const btnDisabled =
  "inline-flex min-h-[34px] flex-1 basis-0 cursor-not-allowed items-center justify-center gap-1 rounded-md border border-zinc-100 bg-zinc-50 px-2 py-1.5 text-[11px] font-medium leading-tight text-zinc-400 sm:min-h-[36px] sm:text-xs";

function ProjectTile({ project, onOpen }: { project: PortfolioProject; onOpen: (p: PortfolioProject) => void }) {
  const stackTitle = project.stack.join(" · ");

  return (
    <motion.article
      initial={{ opacity: 0, y: 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-24px" }}
      transition={{ duration: 0.28, ease: easeOut }}
      className="flex h-full w-full"
      title={stackTitle}
    >
      <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-zinc-200/90 bg-white shadow-[0_2px_8px_-2px_rgba(15,23,42,0.06)] transition-[box-shadow,border-color] duration-200 hover:border-zinc-300/90 hover:shadow-[0_8px_24px_-8px_rgba(15,23,42,0.1)] md:min-h-[196px] md:flex-row lg:min-h-[216px]">
        <div className="relative h-[132px] w-full shrink-0 sm:h-[144px] md:h-auto md:min-h-0 md:w-40 md:max-w-[168px] md:self-stretch md:border-r md:border-zinc-100 lg:w-44 lg:max-w-[176px]">
          <ProjectVisual project={project} className="absolute inset-0 h-full w-full" />
        </div>

        <div className="flex min-h-0 min-w-0 flex-1 flex-col p-4 sm:p-5 md:py-4 md:pl-5 md:pr-4">
          <span className="inline-flex w-fit max-w-full items-center rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-zinc-600 sm:text-[11px]">
            <span className="truncate">{project.tagline}</span>
          </span>

          <h3 className="mt-3 text-base font-semibold leading-snug tracking-tight text-zinc-900 sm:text-lg">{project.name}</h3>

          <p className="mt-1.5 line-clamp-2 text-xs leading-snug text-zinc-500 sm:line-clamp-none sm:truncate sm:text-[13px]" title={stackTitle}>
            {stackPreview(project)}
          </p>

          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-600">{project.description}</p>

          <div className="mt-auto flex gap-1.5 border-t border-zinc-100 pt-3 sm:gap-2">
            <button type="button" className={btnClass} onClick={() => onOpen(project)}>
              <BookOpen className="h-3.5 w-3.5 shrink-0 text-[#2563eb]" strokeWidth={1.5} aria-hidden />
              <span className="text-center">Étude de cas</span>
            </button>
            {project.githubUrl ? (
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className={btnClass} title="GitHub">
                <Github className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden />
                <span>GitHub</span>
              </a>
            ) : (
              <span className={btnDisabled} title="Dépôt non public">
                <Github className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden />
                <span>GitHub</span>
              </span>
            )}
            {project.demoUrl ? (
              <a href={project.demoUrl} target="_blank" rel="noreferrer" className={btnPrimary} title="Démo">
                <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden />
                <span>Démo</span>
              </a>
            ) : (
              <span className={btnDisabled} title="Démo non publique">
                <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden />
                <span>Démo</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [active, setActive] = useState<PortfolioProject | null>(null);

  useEffect(() => {
    if (!active) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <section id="projets" className="scroll-mt-20 border-b border-zinc-200/80 bg-white py-12 md:py-16">
      <div className="mx-auto max-w-[88rem] px-4 sm:px-5 md:px-8 lg:px-10">
        <header className="mb-8 md:mb-10">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#2563eb]">Sélection</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">Projets réels</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-600 md:text-base">
            Trois références issues de vos dépôts locaux analysés : Loaban (Laravel), Magasin Analytics (FastAPI + React), TP
            système (C/Linux).
          </p>
        </header>

        <ul className="grid list-none grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7 xl:gap-8 [&>li]:min-h-0">
          {projects.map((p) => (
            <li key={p.slug} className="flex min-h-0">
              <ProjectTile project={p} onOpen={setActive} />
            </li>
          ))}
        </ul>
      </div>

      <CaseStudyModal open={Boolean(active)} onClose={() => setActive(null)} project={active} />
    </section>
  );
}
