import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, AlertCircle, Clock, Trophy } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function Experience() {
  return (
    <section id="experience" className="relative py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="Internship Experience"
          title="Practical AI engineering & compliance exploration."
          description="Timeline structured with verified details and clearly marked editable placeholders for ongoing internship milestones and measurable outcomes."
        />

        <div className="relative space-y-8 before:absolute before:left-4 before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-blue-500/60 before:via-violet-500/40 before:to-transparent md:before:left-6">
          {portfolioData.experience.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative pl-12 md:pl-16"
            >
              {/* Timeline Node */}
              <div className="absolute left-0 top-1.5 flex h-8 w-8 items-center justify-center rounded-xl border border-blue-500/40 bg-white shadow-glow dark:border-sky-400/40 dark:bg-[#0d111d] md:left-2">
                <Briefcase className="h-4 w-4 text-blue-600 dark:text-sky-400" />
              </div>

              <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                        {exp.role}
                      </h3>
                      <span className="rounded-full border border-blue-500/25 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-600 dark:border-sky-400/25 dark:bg-sky-400/10 dark:text-sky-300">
                        {exp.project}
                      </span>
                    </div>
                    <p
                      className={`mt-1 text-sm font-medium ${
                        exp.isCompanyPlaceholder
                          ? 'text-amber-700 dark:text-amber-300/90'
                          : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-1 font-mono text-xs text-slate-500 dark:text-slate-400 sm:items-end">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-blue-500 dark:text-sky-400" />
                      {exp.startDate} — {exp.endDate}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-violet-500 dark:text-violet-400" />
                      {exp.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Transparency note */}
                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-500/25 bg-amber-500/10 p-3 text-xs text-amber-800 dark:text-amber-200/90">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  <span>{exp.statusNote}</span>
                </div>

                {/* Responsibilities & Scoped Work */}
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <div>
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Scoped Work &amp; Responsibilities
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {exp.responsibilities.map((item) => (
                        <li
                          key={item.text}
                          className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                        >
                          <span
                            className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                              item.confirmed
                                ? 'bg-emerald-500'
                                : 'bg-amber-400/80'
                            }`}
                            title={
                              item.confirmed
                                ? 'Verified completed'
                                : 'Pending confirmation'
                            }
                          />
                          <span>{item.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      <Trophy className="h-3.5 w-3.5 text-violet-500 dark:text-violet-400" />
                      Achievements &amp; Outcomes (Editable)
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {exp.achievements.map((ach) => (
                        <li
                          key={ach}
                          className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-xs leading-relaxed text-slate-600 dark:border-white/15 dark:bg-white/[0.02] dark:text-slate-400"
                        >
                          {ach}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-slate-200/80 pt-4 dark:border-white/[0.08]">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-100/80 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
