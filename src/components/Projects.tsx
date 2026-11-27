import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Github,
  ExternalLink,
  ArrowUpRight,
  Filter,
  CheckCircle2,
  Sparkles,
  Image as ImageIcon,
  Layers,
} from 'lucide-react';
import { portfolioData, ProjectItem } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { ProjectModal } from './ProjectModal';

const accentRingMap: Record<ProjectItem['accentColor'], string> = {
  cyan: 'from-cyan-500/20 via-blue-500/10 to-transparent',
  blue: 'from-blue-500/20 via-indigo-500/10 to-transparent',
  purple: 'from-violet-500/20 via-fuchsia-500/10 to-transparent',
  indigo: 'from-indigo-500/20 via-blue-500/10 to-transparent',
};

const statusBadgeStyle = (status: ProjectItem['status']) => {
  switch (status) {
    case 'Completed':
      return 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300';
    case 'In Progress':
      return 'border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300';
    case 'Concept':
      return 'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300';
  }
};

export function Projects() {
  const [selectedTech, setSelectedTech] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filterTechnologies = useMemo(() => {
    const counts = new Map<string, number>();
    portfolioData.projects.forEach((p) => {
      p.technologies.forEach((t) => {
        counts.set(t, (counts.get(t) ?? 0) + 1);
      });
    });
    return ['All', ...Array.from(counts.keys())];
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedTech === 'All') return portfolioData.projects;
    return portfolioData.projects.filter((p) =>
      p.technologies.includes(selectedTech)
    );
  }, [selectedTech]);

  return (
    <section id="projects" className="relative py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="Featured Projects"
          title="GitHub repositories, active builds & AI concepts."
          description="Projects grounded in my GitHub repositories and engineering work, labeled accurately by stage — Completed, In Progress, or Concept."
        />

        {/* Technology Filter Bar */}
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <span className="mr-1 inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
            <Filter className="h-3.5 w-3.5" />
            Filter:
          </span>
          {filterTechnologies.map((tech) => {
            const active = selectedTech === tech;
            return (
              <button
                key={tech}
                type="button"
                onClick={() => setSelectedTech(tech)}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-all ${
                  active
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-glow'
                    : 'border border-slate-200/90 bg-white/80 text-slate-600 hover:border-blue-500/40 hover:text-blue-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-sky-400/40 dark:hover:text-sky-300'
                }`}
              >
                {tech}
              </button>
            );
          })}
        </div>

        {/* Project Cards */}
        <div className="grid gap-6 lg:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="glass-card glass-card-hover group relative flex flex-col overflow-hidden rounded-2xl p-6 sm:p-7"
            >
              {/* Subtle top gradient wash */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${accentRingMap[project.accentColor]} opacity-70 transition-opacity group-hover:opacity-100`}
              />

              <div className="relative flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {project.domain}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${statusBadgeStyle(
                    project.status
                  )}`}
                >
                  <Sparkles className="h-3 w-3" />
                  {project.status}
                </span>
              </div>

              {/* Real UI Screenshot Preview when available */}
              {project.previewImage && (
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`Preview ${project.title} screenshots`}
                  className="relative mt-4 block overflow-hidden rounded-xl border border-slate-200/80 bg-slate-950/50 text-left dark:border-white/10"
                >
                  <img
                    src={project.previewImage}
                    alt={`${project.title} preview screenshot`}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md border border-white/15 bg-slate-950/80 px-2 py-1 font-mono text-[10px] font-medium text-slate-200 backdrop-blur-md">
                    <ImageIcon className="h-3 w-3 text-sky-400" />
                    {project.galleryImages?.length ?? 1} UI Previews
                  </span>
                </button>
              )}

              <h3 className="relative mt-4 font-display text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                {project.title}
              </h3>

              {project.contextBadge && (
                <p className="relative mt-1 font-mono text-xs font-medium text-blue-600 dark:text-sky-400">
                  {project.contextBadge}
                </p>
              )}

              <p className="relative mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.description}
              </p>

              {/* Key Features Preview */}
              <ul className="relative mt-4 grid gap-1.5 sm:grid-cols-2">
                {project.features.slice(0, 4).map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-500 dark:text-sky-400" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              {/* Technology Tags */}
              <div className="relative mt-5 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-200/90 bg-slate-100/80 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Footer */}
              <div className="relative mt-auto pt-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-5 dark:border-white/[0.08]">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-blue-500/50 hover:text-blue-600 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-100 dark:hover:border-sky-400/50 dark:hover:text-sky-300"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>View on GitHub</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-slate-300/90 px-3 py-2 font-mono text-[11px] text-slate-500 dark:border-white/15 dark:text-slate-400">
                        <Github className="h-3.5 w-3.5" />
                        <span>Repo Not Published</span>
                      </span>
                    )}

                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}

                    {project.architectureDiagramUrl && (
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-blue-500/25 bg-blue-500/10 px-3.5 py-2 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-500/20 dark:border-sky-400/25 dark:bg-sky-400/10 dark:text-sky-300 dark:hover:bg-sky-400/20"
                      >
                        <Layers className="h-3.5 w-3.5" />
                        <span>Architecture Preview</span>
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-sky-400"
                  >
                    <span>Full Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
