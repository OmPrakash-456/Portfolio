import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Github,
  Linkedin,
  Download,
  Send,
  Copy,
  Check,
  MapPin,
  AlertCircle,
  Info,
  ExternalLink,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialForm: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const { contact, personal } = portfolioData;
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'submitted' | 'info' | 'error'
  >('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const configuredEmail = contact.email.trim();
  const hasEmail = Boolean(configuredEmail);
  const hasBackend = Boolean(contact.formEndpoint);

  const handleCopyEmail = async () => {
    if (!hasEmail) return;
    try {
      await navigator.clipboard.writeText(configuredEmail);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleCopyDraft = async () => {
    const draft = `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\nSubject: ${form.subject.trim()}\n\n${form.message.trim()}`;
    try {
      await navigator.clipboard.writeText(draft);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<FormState> = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    if (contact.formEndpoint) {
      setStatus('submitting');
      try {
        const res = await fetch(contact.formEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error('Request failed');
        setStatus('submitted');
        setStatusMessage('Thank you! Your message has been sent successfully.');
        setForm(initialForm);
      } catch {
        setStatus('error');
        setStatusMessage(
          hasEmail
            ? 'Form endpoint could not deliver your message. Please email directly instead.'
            : 'Form endpoint failed and no fallback email is configured yet.'
        );
      }
      return;
    }

    // No backend configured: never show a fake "sent" success message.
    if (hasEmail) {
      const mailtoUrl = `mailto:${encodeURIComponent(
        configuredEmail
      )}?subject=${encodeURIComponent(
        `[Portfolio] ${form.subject.trim()}`
      )}&body=${encodeURIComponent(
        `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
      )}`;

      window.location.href = mailtoUrl;
      setStatus('info');
      setStatusMessage(
        'No server backend is connected to this form. Your default email app has been opened with a pre-filled draft to send directly.'
      );
      return;
    }

    setStatus('info');
    setStatusMessage(
      'No form backend (Formspree/Web3Forms) or Gmail address is configured yet. Add your email or formEndpoint in src/data/portfolioData.ts, or use LinkedIn / GitHub on the left.'
    );
  };

  return (
    <section id="contact" className="relative py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s connect for internships, AI projects & collaboration."
          description="Reach out for AI engineering internships, research collaborations, or software development opportunities."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Direct Channels & Resume */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="space-y-5 lg:col-span-5"
          >
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                Direct Channels
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Connect directly via LinkedIn, GitHub, or email.
              </p>

              <div className="mt-5 space-y-3">
                {/* Email */}
                <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 dark:border-white/[0.08] dark:bg-white/[0.03]">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-sky-400">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        Gmail {hasEmail ? '' : '(Editable Config)'}
                      </p>
                      {hasEmail ? (
                        <a
                          href={`mailto:${configuredEmail}`}
                          className="block truncate text-sm font-medium text-slate-800 hover:text-blue-600 dark:text-slate-200 dark:hover:text-sky-400"
                        >
                          {configuredEmail}
                        </a>
                      ) : (
                        <p className="truncate text-xs text-amber-700 dark:text-amber-300/90">
                          Set <code className="font-mono">contact.email</code> in{' '}
                          <code className="font-mono">portfolioData.ts</code>
                        </p>
                      )}
                    </div>
                  </div>
                  {hasEmail && (
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      title="Copy email address"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:border-white/10 dark:text-slate-400 dark:hover:text-sky-400"
                    >
                      {copiedEmail ? (
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  )}
                </div>

                {/* LinkedIn */}
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 transition-colors hover:border-blue-500/40 dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:border-sky-400/40"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-sky-400">
                      <Linkedin className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        LinkedIn
                      </p>
                      <p className="truncate text-sm font-medium text-slate-800 group-hover:text-blue-600 dark:text-slate-200 dark:group-hover:text-sky-400">
                        linkedin.com/in/om-prakash-6ba4a0328
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-blue-500 dark:group-hover:text-sky-400" />
                </a>

                {/* GitHub */}
                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 transition-colors hover:border-blue-500/40 dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:border-sky-400/40"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 text-violet-600 dark:text-violet-400">
                      <Github className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        GitHub
                      </p>
                      <p className="truncate text-sm font-medium text-slate-800 group-hover:text-blue-600 dark:text-slate-200 dark:group-hover:text-sky-400">
                        github.com/OmPrakash-456
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-blue-500 dark:group-hover:text-sky-400" />
                </a>
              </div>

              <div className="mt-5 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-blue-500 dark:text-sky-400" />
                <span>{personal.location}</span>
              </div>

              <a
                href={contact.resumeUrl}
                download={contact.resumeFileName}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-glow transition-all hover:brightness-110"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card rounded-2xl p-6 sm:p-8"
            >
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                Send a Message
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Have an internship role, AI project idea, or question? Compose your message below.
              </p>

              {!hasBackend && (
                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-blue-500/20 bg-blue-500/5 p-3 text-xs leading-relaxed text-slate-600 dark:border-sky-400/20 dark:bg-sky-400/5 dark:text-slate-300">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
                  <span>
                    <strong className="font-semibold">Client-side form:</strong>{' '}
                    No backend server is connected yet.{' '}
                    {hasEmail
                      ? 'Submitting opens your email client with a pre-filled draft, or set a Formspree/Web3Forms URL in contact.formEndpoint.'
                      : 'Add your Gmail in contact.email for mailto: drafts, or connect Formspree/Web3Forms in contact.formEndpoint (src/data/portfolioData.ts).'}
                  </span>
                </div>
              )}

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-slate-200 bg-white/80 px-4 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-blue-500 dark:border-white/10 dark:bg-[#080b12] dark:text-white dark:focus:border-sky-400"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-500">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-slate-200 bg-white/80 px-4 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-blue-500 dark:border-white/10 dark:bg-[#080b12] dark:text-white dark:focus:border-sky-400"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-500">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Internship Opportunity / Project Collaboration"
                  className="w-full rounded-xl border border-slate-200 bg-white/80 px-4 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-blue-500 dark:border-white/10 dark:bg-[#080b12] dark:text-white dark:focus:border-sky-400"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-rose-500">{errors.subject}</p>
                )}
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share details about the opportunity or project..."
                  className="w-full resize-y rounded-xl border border-slate-200 bg-white/80 px-4 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-blue-500 dark:border-white/10 dark:bg-[#080b12] dark:text-white dark:focus:border-sky-400"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-500">{errors.message}</p>
                )}
              </div>

              {status !== 'idle' && statusMessage && (
                <div
                  role="status"
                  className={`mt-4 flex items-start gap-2 rounded-xl border p-3 text-xs ${
                    status === 'error'
                      ? 'border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-300'
                      : status === 'info'
                      ? 'border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-200'
                      : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                  }`}
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{statusMessage}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-glow transition-all hover:brightness-110 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {status === 'submitting'
                      ? 'Sending...'
                      : hasBackend
                      ? 'Send Message'
                      : hasEmail
                      ? 'Open Email Draft'
                      : 'Send Message'}
                  </span>
                </button>

                {!hasBackend && (
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-4 py-3 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-sky-400/40 dark:hover:text-sky-300"
                  >
                    {copiedDraft ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        <span>Copied Draft</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
