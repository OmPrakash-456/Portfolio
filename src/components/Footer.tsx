import { Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Footer() {
  const { personal, contact } = portfolioData;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 bg-white/60 py-10 backdrop-blur-md dark:border-white/[0.08] dark:bg-[#05060a]/80">
      <div className="section-container flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex flex-col items-center gap-1 text-center sm:items-start sm:text-left">
          <div className="flex items-center gap-2 font-display text-sm font-semibold text-slate-900 dark:text-white">
            <Terminal className="h-4 w-4 text-blue-600 dark:text-sky-400" />
            <span>{personal.name}</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            B.E. Artificial Intelligence and Data Science · {personal.college}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:border-white/10 dark:text-slate-400 dark:hover:border-sky-400/40 dark:hover:text-sky-400"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:border-white/10 dark:text-slate-400 dark:hover:border-sky-400/40 dark:hover:text-sky-400"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={contact.email.trim() ? `mailto:${contact.email.trim()}` : '#contact'}
            aria-label={contact.email.trim() ? 'Email' : 'Contact section'}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:border-white/10 dark:text-slate-400 dark:hover:border-sky-400/40 dark:hover:text-sky-400"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>

        <p className="font-mono text-xs text-slate-500 dark:text-slate-500">
          © {year} {personal.name}. Built with React &amp; Tailwind.
        </p>
      </div>
    </footer>
  );
}
