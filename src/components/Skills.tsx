import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Brain,
  Cpu,
  Globe,
  Wrench,
  Database,
  Layers,
} from 'lucide-react';
import { portfolioData, SkillCategory } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const iconMap: Record<SkillCategory['iconName'], typeof Code2> = {
  code: Code2,
  brain: Brain,
  cpu: Cpu,
  globe: Globe,
  wrench: Wrench,
  database: Database,
};

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? portfolioData.skills
      : portfolioData.skills.filter((c) => c.id === selectedCategory);

  return (
    <section id="skills" className="relative py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools, frameworks, and AI stacks I work with."
          description="Organized across programming, machine learning, local LLM experimentation, full-stack web APIs, and data tooling. Listed transparently without artificial proficiency bars."
        />

        {/* Interactive Category Selector */}
        <div
          className="mb-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter technical skill categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-glow'
                : 'border border-slate-200/90 bg-white/80 text-slate-700 hover:border-blue-500/40 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-sky-400/40'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>All Categories</span>
          </button>

          {portfolioData.skills.map((category) => {
            const Icon = iconMap[category.iconName];
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                  active
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-glow'
                    : 'border border-slate-200/90 bg-white/80 text-slate-700 hover:border-blue-500/40 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-sky-400/40'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{category.title}</span>
              </button>
            );
          })}
        </div>

        {/* Category Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, index) => {
            const Icon = iconMap[category.iconName];
            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="glass-card glass-card-hover group flex flex-col rounded-2xl p-6"
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/20 bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-blue-600 transition-transform group-hover:scale-105 dark:border-sky-400/20 dark:text-sky-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                        {category.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {category.skills.length}{' '}
                        {category.skills.length === 1 ? 'technology' : 'technologies'}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mb-4 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {category.subtitle}
                </p>

                <div className="mt-auto flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="rounded-lg border border-slate-200/90 bg-slate-50 px-3 py-1.5 font-mono text-xs font-medium text-slate-700 transition-colors group-hover:border-blue-500/25 dark:border-white/[0.08] dark:bg-[#090c15] dark:text-slate-200 dark:group-hover:border-sky-400/25"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
