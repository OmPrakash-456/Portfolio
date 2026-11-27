import { motion } from 'framer-motion';
import { CheckCircle2, User, Sparkles, Compass } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function About() {
  const { personal } = portfolioData;

  return (
    <section id="about" className="relative py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering intelligence from fundamentals to real-world systems."
          description={personal.professionalIntroduction}
        />

        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Profile Image / Placeholder Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-4"
          >
            <div className="glass-card glass-card-hover overflow-hidden rounded-2xl p-5">
              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-xl border border-slate-200/80 bg-gradient-to-br from-slate-100 via-blue-50 to-violet-50 dark:border-white/10 dark:from-[#0c1120] dark:via-[#11172a] dark:to-[#18122b]">
                {personal.profileImageUrl ? (
                  <img
                    src={personal.profileImageUrl}
                    alt={`${personal.name} profile portrait`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <div className="relative mb-4 flex h-24 w-24 items-center justify-center rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-500/15 to-violet-500/20 shadow-glow">
                      <User className="h-10 w-10 text-blue-600 dark:text-sky-400" />
                      <span className="absolute -bottom-2 -right-2 rounded-lg border border-white/15 bg-slate-900 px-2 py-0.5 font-mono text-[10px] font-semibold text-sky-400">
                        {personal.monogram}
                      </span>
                    </div>
                    <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                      Profile Photo Placeholder
                    </p>
                    <p className="mt-1.5 max-w-[210px] text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      Add your portrait at <code className="font-mono">public/profile.jpg</code> and
                      update <code className="font-mono">portfolioData.ts</code>.
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-4 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-display text-base font-semibold text-slate-900 dark:text-white">
                    {personal.name}
                  </span>
                  <span className="rounded-md bg-blue-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-blue-600 dark:text-sky-400">
                    3rd Year
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  B.E. Artificial Intelligence &amp; Data Science
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-500">
                  {personal.college}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Narrative & Focus Areas */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="space-y-6 lg:col-span-8"
          >
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              <div className="space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                {personal.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 border-t border-slate-200/80 pt-6 dark:border-white/[0.08]">
                <h3 className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
                  <Compass className="h-4 w-4 text-blue-500 dark:text-sky-400" />
                  What Drives My Work
                </h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {personal.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-500 dark:text-sky-400" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Interests Tag Cloud */}
            <div className="glass-card rounded-2xl p-6">
              <div className="mb-3 flex items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
                  <Sparkles className="h-4 w-4 text-violet-500 dark:text-violet-400" />
                  Domains &amp; Technical Interests
                </h3>
                <span className="hidden font-mono text-[11px] text-slate-500 sm:inline">
                  {personal.personalSideNote}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {personal.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-lg border border-slate-200/90 bg-slate-100/80 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-sky-400/40 dark:hover:text-sky-300"
                  >
                    {interest}
                  </span>
                ))}
              </div>
              <p className="mt-3 font-mono text-[11px] text-slate-500 sm:hidden">
                {personal.personalSideNote}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
