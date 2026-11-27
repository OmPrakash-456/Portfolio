import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, FileBadge2, Sparkles } from 'lucide-react';
import { portfolioData, CredentialItem } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const categories: ('All' | CredentialItem['category'])[] = [
  'All',
  'AI',
  'Machine Learning',
  'Python',
  'Generative AI',
  'Hackathons',
  'Technical Workshops',
  'Academic Achievements',
];

export function Credentials() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>('All');

  const items =
    activeCategory === 'All'
      ? portfolioData.credentials
      : portfolioData.credentials.filter((c) => c.category === activeCategory);

  return (
    <section id="credentials" className="relative py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="Certifications & Achievements"
          title="Verified credentials, hackathons & workshops."
          description="Structured categories ready for your verified certificates, hackathon records, and academic achievements. Editable placeholders are preserved below so nothing unverified is fabricated."
        />

        {/* Category Filter Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-all ${
                  active
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-glow'
                    : 'border border-slate-200/90 bg-white/80 text-slate-600 hover:border-blue-500/40 hover:text-blue-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-sky-400/40 dark:hover:text-sky-300'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Credentials Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className={`glass-card glass-card-hover flex flex-col rounded-2xl p-6 ${
                item.isPlaceholder
                  ? 'border-dashed border-slate-300/90 dark:border-white/15'
                  : ''
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/20 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-600 dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-sky-300">
                  {item.category === 'Hackathons' ? (
                    <Sparkles className="h-3 w-3" />
                  ) : (
                    <Award className="h-3 w-3" />
                  )}
                  {item.category}
                </span>

                {item.isPlaceholder && (
                  <span className="rounded-md bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-amber-700 dark:text-amber-300">
                    Editable Slot
                  </span>
                )}
              </div>

              <h3 className="mt-4 font-display text-base font-semibold text-slate-900 dark:text-white">
                {item.title}
              </h3>

              <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                {item.issuer} · {item.date}
              </p>

              <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {item.description}
              </p>

              <div className="mt-auto pt-5">
                {item.credentialUrl ? (
                  <a
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-blue-600 hover:underline dark:text-sky-400"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Verify Credential</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400 dark:text-slate-500">
                    <FileBadge2 className="h-3.5 w-3.5" />
                    <span>Update in src/data/portfolioData.ts</span>
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
