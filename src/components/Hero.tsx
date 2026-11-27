import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
  Github,
  Linkedin,
  Sparkles,
  MapPin,
  Cpu,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { HeroCanvas } from './HeroCanvas';

interface HeroProps {
  isDark: boolean;
}

export function Hero({ isDark }: HeroProps) {
  const { personal, contact } = portfolioData;

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-16"
    >
      {/* Subtle Grid & Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-light bg-[size:44px_44px] dark:bg-grid-dark"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 -left-36 h-[420px] w-[420px] rounded-full bg-blue-500/15 blur-[110px] dark:bg-blue-600/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[440px] w-[440px] rounded-full bg-violet-500/15 blur-[120px] dark:bg-violet-600/20"
      />

      <HeroCanvas isDark={isDark} />

      <div className="section-container relative z-10 grid items-center gap-12 lg:grid-cols-12">
        {/* Left Column: Primary Typography & Actions */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-blue-500/25 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm backdrop-blur-md dark:border-sky-400/20 dark:bg-white/[0.04] dark:text-slate-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>{personal.availabilityBadge}</span>
          </div>

          <p className="font-mono text-xs font-semibold uppercase tracking-[0.26em] text-blue-600 dark:text-sky-400 sm:text-sm">
            {personal.displayName}
          </p>

          <h1 className="mt-3 font-display text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
            Building Intelligent Solutions with{' '}
            <span className="gradient-text">AI and Code.</span>
          </h1>

          <p className="mt-4 font-mono text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
            {personal.professionalTitle}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            {personal.subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-glow transition-all hover:scale-[1.02] hover:brightness-110"
            >
              <span>View My Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href={contact.resumeUrl}
              download={contact.resumeFileName}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/85 px-5 py-3 text-sm font-semibold text-slate-800 backdrop-blur-md transition-all hover:border-blue-500/50 hover:text-blue-600 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-100 dark:hover:border-sky-400/50 dark:hover:text-sky-300"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300/80 bg-transparent px-5 py-3 text-sm font-semibold text-slate-700 transition-all hover:border-slate-400 hover:bg-slate-100 dark:border-white/10 dark:text-slate-300 dark:hover:border-white/25 dark:hover:bg-white/[0.05] dark:hover:text-white"
            >
              <Mail className="h-4 w-4" />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Social Icons & Quick Meta */}
          <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-slate-200/80 pt-6 dark:border-white/[0.08]">
            <div className="flex items-center gap-2.5">
              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                title={
                  contact.isGithubPlaceholder
                    ? 'GitHub (Update URL in portfolioData.ts)'
                    : 'GitHub Profile'
                }
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 transition-all hover:-translate-y-0.5 hover:border-blue-500/40 hover:text-blue-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-sky-400/40 dark:hover:text-sky-400"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                title={
                  contact.isLinkedinPlaceholder
                    ? 'LinkedIn (Update URL in portfolioData.ts)'
                    : 'LinkedIn Profile'
                }
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 transition-all hover:-translate-y-0.5 hover:border-blue-500/40 hover:text-blue-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-sky-400/40 dark:hover:text-sky-400"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-blue-500 dark:text-sky-400" />
              <span>{personal.location}</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Futuristic AI System Telemetry Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <div className="glass-card relative overflow-hidden rounded-2xl p-6 shadow-2xl">
            <div
              aria-hidden="true"
              className="absolute -right-14 -top-14 h-40 w-40 rounded-full bg-gradient-to-br from-blue-500/20 to-violet-500/20 blur-2xl"
            />

            <div className="relative flex items-center justify-between border-b border-slate-200/80 pb-4 dark:border-white/[0.08]">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 text-blue-600 dark:text-sky-400">
                  <Cpu className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-xs font-semibold text-slate-900 dark:text-white">
                    profile.config.ts
                  </p>
                  <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    B.E. AI &amp; Data Science
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-violet-600 dark:text-violet-300">
                <Sparkles className="h-3 w-3" />
                Year 3
              </span>
            </div>

            <div className="relative mt-5 space-y-3.5 font-mono text-xs">
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 dark:border-white/[0.06] dark:bg-[#07090f]/80">
                <span className="text-slate-400">// Academic Track</span>
                <p className="mt-1 text-slate-800 dark:text-slate-200">
                  Saranathan College of Engineering
                </p>
                <p className="text-slate-500 dark:text-slate-400">
                  Tiruchirappalli, Tamil Nadu
                </p>
              </div>

              <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 dark:border-white/[0.06] dark:bg-[#07090f]/80">
                <span className="text-slate-400">// Core Focus</span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {[
                    'Generative AI',
                    'Computer Vision',
                    'Local LLMs',
                    'AI Agents',
                    'FastAPI + React',
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-blue-500/20 bg-blue-500/10 px-2 py-0.5 text-[11px] text-blue-700 dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-sky-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 dark:border-white/[0.06] dark:bg-[#07090f]/80">
                <span className="text-slate-400">// Local AI Stack</span>
                <p className="mt-1 text-slate-700 dark:text-slate-300">
                  Ollama · Llama · Qwen · YOLOv8 · Python
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
