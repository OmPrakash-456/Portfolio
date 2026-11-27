import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Github,
  ExternalLink,
  CheckCircle2,
  Info,
  Layers,
  AlertCircle,
  Image as ImageIcon,
} from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);

  useEffect(() => {
    setSelectedImageIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  const gallery = project?.galleryImages ?? [];
  const activeGalleryImage = gallery[selectedImageIdx] ?? null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key="project-modal-panel"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-[#0d111d] sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition-colors hover:border-slate-300 hover:text-slate-900 dark:border-white/10 dark:text-slate-400 dark:hover:border-white/20 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-10">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${project.status === 'Completed'
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : project.status === 'In Progress'
                        ? 'border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300'
                        : 'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300'
                    }`}
                >
                  {project.status}
                </span>
                {project.contextBadge && (
                  <span className="rounded-full border border-violet-500/25 bg-violet-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-violet-600 dark:text-violet-300">
                    {project.contextBadge}
                  </span>
                )}
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white"
              >
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {project.subtitle}
              </p>
            </div>

            {/* Real UI Screenshots Gallery (when available in repo) */}
            {activeGalleryImage && (
              <div className="mt-5 rounded-xl border border-slate-200/80 bg-slate-950/90 p-3 dark:border-white/10">
                <div className="mb-2 flex items-center justify-between text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
                    <ImageIcon className="h-3.5 w-3.5 text-sky-400" />
                    {activeGalleryImage.caption}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {selectedImageIdx + 1} / {gallery.length}
                  </span>
                </div>
                <img
                  src={activeGalleryImage.src}
                  alt={activeGalleryImage.caption}
                  className="aspect-[16/9] w-full rounded-lg object-cover object-top"
                />
                {gallery.length > 1 && (
                  <div className="mt-2.5 flex gap-2 overflow-x-auto pb-1">
                    {gallery.map((img, idx) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setSelectedImageIdx(idx)}
                        className={`shrink-0 overflow-hidden rounded-md border transition-all ${idx === selectedImageIdx
                            ? 'border-sky-400 ring-2 ring-sky-400/30'
                            : 'border-white/10 opacity-65 hover:opacity-100'
                          }`}
                      >
                        <img
                          src={img.src}
                          alt={img.caption}
                          className="h-11 w-20 object-cover object-top"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Honest Status Notice */}
            <div
              className={`mt-5 flex items-start gap-2.5 rounded-xl border p-3.5 text-xs leading-relaxed ${project.status === 'Completed'
                  ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200/90'
                  : 'border-amber-500/25 bg-amber-500/10 text-amber-800 dark:text-amber-200/90'
                }`}
            >
              <AlertCircle
                className={`mt-0.5 h-4 w-4 shrink-0 ${project.status === 'Completed'
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-amber-600 dark:text-amber-400'
                  }`}
              />
              <div>
                <span className="font-semibold">Project Status: </span>
                {project.statusNote}
              </div>
            </div>

            {/* Problem & Solution */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-white/[0.08] dark:bg-white/[0.03]">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Problem Statement
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {project.problemStatement}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-white/[0.08] dark:bg-white/[0.03]">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {project.status === 'Completed'
                    ? 'Implemented Solution'
                    : 'Proposed Solution'}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {project.solutionSummary}
                </p>
              </div>
            </div>

            {/* Features */}
            <div className="mt-6">
              <h4 className="flex items-center gap-2 font-display text-sm font-semibold text-slate-900 dark:text-white">
                <CheckCircle2 className="h-4 w-4 text-blue-500 dark:text-sky-400" />
                Key Features
              </h4>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500 dark:bg-sky-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Architecture Highlights */}
            <div className="mt-6">
              <h4 className="flex items-center gap-2 font-display text-sm font-semibold text-slate-900 dark:text-white">
                <Layers className="h-4 w-4 text-violet-500 dark:text-violet-400" />
                Architecture Outline
              </h4>
              <ul className="mt-3 space-y-2">
                {project.architectureHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 rounded-lg border border-slate-200/80 bg-slate-50/60 px-3 py-2 text-xs text-slate-700 dark:border-white/[0.06] dark:bg-white/[0.02] dark:text-slate-300"
                  >
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-500 dark:text-violet-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="mt-6">
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Technology Stack
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer Links */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-white/10">
              <div className="flex flex-wrap gap-3">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>View on GitHub</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-slate-300 px-4 py-2 text-xs font-medium text-slate-500 dark:border-white/15 dark:text-slate-400">
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub Repo: Not Yet Published</span>
                  </span>
                )}

                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Open Live Demo</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/[0.06]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
