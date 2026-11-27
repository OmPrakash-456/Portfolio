import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function Education() {
  const [primaryDegree, ...schooling] = portfolioData.education;

  return (
    <section id="education" className="relative py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="Education"
          title="Academic foundation in AI & Data Science."
          description="Currently pursuing an undergraduate engineering degree in Artificial Intelligence and Data Science in Tiruchirappalli, Tamil Nadu."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Primary B.E. Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="glass-card glass-card-hover relative overflow-hidden rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-blue-500/15 blur-3xl"
            />

            <div className="relative flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-500/20 to-violet-500/20 text-blue-600 dark:border-sky-400/30 dark:text-sky-400">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                    {primaryDegree.academicStatus}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                    {primaryDegree.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-blue-600 dark:text-sky-400">
                    {primaryDegree.institution}
                  </p>
                </div>
              </div>
            </div>

            <div className="relative mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 dark:border-white/[0.08] dark:bg-white/[0.03]">
                <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <Calendar className="h-3 w-3" />
                  Admission
                </span>
                <p className="mt-1 font-mono text-xs font-medium text-slate-700 dark:text-slate-200">
                  {primaryDegree.admissionYear}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 dark:border-white/[0.08] dark:bg-white/[0.03]">
                <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <Calendar className="h-3 w-3" />
                  Graduation
                </span>
                <p className="mt-1 font-mono text-xs font-medium text-slate-700 dark:text-slate-200">
                  {primaryDegree.graduationYear}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 dark:border-white/[0.08] dark:bg-white/[0.03]">
                <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <Award className="h-3 w-3" />
                  CGPA
                </span>
                <p className="mt-1 font-mono text-xs font-medium text-slate-700 dark:text-slate-200">
                  {primaryDegree.cgpa}
                </p>
              </div>
            </div>

            <div className="relative mt-5 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-blue-500 dark:text-sky-400" />
              <span>{primaryDegree.location}</span>
            </div>

            <ul className="relative mt-5 space-y-2 border-t border-slate-200/80 pt-5 dark:border-white/[0.08]">
              {primaryDegree.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500 dark:bg-sky-400" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Schooling Timeline */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {schooling.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.08 * (idx + 1) }}
                className="glass-card glass-card-hover flex-1 rounded-2xl p-6"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {item.academicStatus}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-semibold text-slate-900 dark:text-white">
                      {item.degree}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-violet-600 dark:text-violet-400">
                      {item.institution}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-4 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {item.location}
                  </span>
                  <span>
                    {item.admissionYear} – {item.graduationYear}
                  </span>
                </div>

                {item.highlights[0] && (
                  <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.highlights[0]}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
