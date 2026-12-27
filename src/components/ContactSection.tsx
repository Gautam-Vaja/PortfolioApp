import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  ArrowUpRight,
  Copy,
  Check,
  Send,
  FileText,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolio-data';
import { validateContactForm, sanitizeInput } from '../utils/portfolio-utils';
import { ContactFormData } from '../types/portfolio';
import { ScrollReveal } from './ui/MotionPrimitives';

interface ContactSectionProps {
  onOpenResume: () => void;
}

export default function ContactSection({ onOpenResume }: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [statusMessage, setStatusMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned: ContactFormData = {
      name: sanitizeInput(formData.name),
      email: sanitizeInput(formData.email),
      subject: sanitizeInput(formData.subject),
      message: sanitizeInput(formData.message),
    };

    const result = validateContactForm(cleaned);
    if (!result.isValid) {
      setErrors(result.errors);
      setStatusMessage('Please fix the highlighted form errors before sending.');
      return;
    }

    setErrors({});
    try {
      const stored = JSON.parse(localStorage.getItem('gautam_messages') || '[]');
      stored.push({ ...cleaned, date: new Date().toISOString() });
      localStorage.setItem('gautam_messages', JSON.stringify(stored));
    } catch {
      // Ignore storage errors
    }

    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      cleaned.subject
    )}&body=${encodeURIComponent(
      `${cleaned.message}\n\n— ${cleaned.name} (${cleaned.email})`
    )}`;
    window.location.href = mailtoUrl;

    setStatusMessage('Message prepared and ready in your email client.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="py-14 sm:py-20 lg:py-24 border-t border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal>
          <div className="surface-card contact-pastel-wash rounded-[28px] p-5 sm:rounded-[32px] sm:p-10 lg:p-12 space-y-7">
            {/* Availability Header */}
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-[11px] font-mono-label font-bold text-emerald-700 dark:text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-500 pulse-ring-slow" aria-hidden="true" />
                <span>AVAILABLE FOR OPPORTUNITIES</span>
              </div>

              <h2 className="section-display-title font-extrabold tracking-tight text-[var(--text-primary)]">
                Let&apos;s build your next{' '}
                <span className="font-serif-italic text-[var(--accent-coral-text)]">
                  app.
                </span>
              </h2>

              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                Looking for a Flutter Developer for a full-time mobile role, internship-to-hire team, or cross-platform project? Reach out directly using any channel below.
              </p>
            </div>

            {/* 2-Column Contact Tile Grid */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {/* Email Copy Tile */}
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                onClick={handleCopyEmail}
                className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 text-left transition-colors hover:border-[var(--border-strong)] cursor-pointer sm:flex-nowrap sm:p-4"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500/12 text-[var(--accent-coral-text)]">
                    <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono-label font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Email
                    </div>
                    <div className="truncate text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                      {PERSONAL_INFO.email}
                    </div>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--bg-page)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-secondary)]">
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </span>
              </motion.button>

              {/* Phone Tile */}
              <motion.a
                whileHover={{ y: -2 }}
                href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 text-left transition-colors hover:border-[var(--border-strong)] no-underline sm:p-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/12 text-sky-600 dark:text-sky-400">
                    <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono-label font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Phone
                    </div>
                    <div className="truncate text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                      {PERSONAL_INFO.phone}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
              </motion.a>

              {/* Location Tile */}
              <div className="flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 sm:p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
                  <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="text-[10px] font-mono-label font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Location
                  </div>
                  <div className="truncate text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                    {PERSONAL_INFO.location}, India
                  </div>
                </div>
              </div>

              {/* GitHub Tile */}
              <motion.a
                whileHover={{ y: -2 }}
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 transition-colors hover:border-[var(--border-strong)] no-underline sm:p-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/12 text-violet-600 dark:text-violet-400">
                    <Github className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono-label font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      GitHub
                    </div>
                    <div className="truncate text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                      github.com/{PERSONAL_INFO.githubUser}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
              </motion.a>

              {/* Full-Width LinkedIn Tile */}
              <motion.a
                whileHover={{ y: -2 }}
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:col-span-2 flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 transition-colors hover:border-[var(--border-strong)] no-underline sm:p-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/12 text-amber-600 dark:text-amber-400">
                    <Linkedin className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono-label font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      LinkedIn
                    </div>
                    <div className="truncate text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                      linkedin.com/in/{PERSONAL_INFO.linkedinUser}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
              </motion.a>
            </div>

            {/* Primary CTA Pill Row */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setShowForm((prev) => !prev)}
                aria-expanded={showForm}
                className="pill-btn-primary inline-flex items-center gap-2 rounded-full bg-[var(--accent-coral)] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5 active:scale-95 cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{showForm ? 'Hide Message Form' : 'Send a Message'}</span>
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-bold text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)] cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5 text-[var(--accent-coral-text)]" aria-hidden="true" />
                <span>View Resume</span>
              </button>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-bold text-[var(--text-primary)] hover:border-[var(--border-strong)] no-underline"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-bold text-[var(--text-primary)] hover:border-[var(--border-strong)] no-underline"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Animated Expandable Accessible Contact Form */}
            <AnimatePresence initial={false}>
              {showForm && (
                <motion.form
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-bold text-[var(--text-primary)] mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="e.g. Sarah Patel"
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2.5 text-xs text-[var(--text-primary)]"
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-1 text-[11px] font-medium text-red-600 dark:text-red-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-bold text-[var(--text-primary)] mb-1.5"
                      >
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2.5 text-xs text-[var(--text-primary)]"
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-1 text-[11px] font-medium text-red-600 dark:text-red-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-bold text-[var(--text-primary)] mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      placeholder="Flutter Developer Opportunity"
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2.5 text-xs text-[var(--text-primary)]"
                    />
                    {errors.subject && (
                      <p id="contact-subject-error" className="mt-1 text-[11px] font-medium text-red-600 dark:text-red-400">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-bold text-[var(--text-primary)] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Tell me about the role or mobile app project..."
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2.5 text-xs text-[var(--text-primary)]"
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1 text-[11px] font-medium text-red-600 dark:text-red-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p aria-live="polite" className="text-xs font-medium text-[var(--text-secondary)]">
                      {statusMessage}
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-5 py-2.5 text-xs font-bold text-[var(--bg-surface)] cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
