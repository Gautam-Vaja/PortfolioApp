import React from 'react';
import {
  Download,
  Eye,
  ExternalLink,
  FileText,
  Briefcase,
  GraduationCap,
  CheckCircle2,
} from 'lucide-react';
import { RESUME_DOWNLOAD_NAME, RESUME_PDF_PATH } from '../data/portfolio-data';
import { ScrollReveal } from './ui/MotionPrimitives';
import ResumeDocument from './ResumeDocument';

interface ResumeSectionProps {
  onOpenResume: () => void;
}

export default function ResumeSection({ onOpenResume }: ResumeSectionProps) {
  return (
    <section id="resume" className="py-14 sm:py-20 lg:py-24 border-t border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8 sm:space-y-10">
        <ScrollReveal className="max-w-2xl space-y-2">
          <p className="text-xs font-mono-label font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
            07 / Resume &amp; CV
          </p>
          <h2 className="section-display-title font-extrabold tracking-tight text-[var(--text-primary)]">
            Curriculum Vitae &amp;{' '}
            <span className="font-serif-italic text-[var(--accent-coral-text)]">
              PDF download.
            </span>
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Review the complete one-page Flutter Developer resume or download the verified PDF directly.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left Summary + Download Actions */}
          <ScrollReveal className="lg:col-span-5">
            <div className="surface-card spotlight-card wash-blue rounded-3xl p-5 sm:p-7 space-y-5">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-coral)]/12 text-[var(--accent-coral-text)]">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-mono-label font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Official 1-Page CV
                  </div>
                  <div className="truncate text-base font-extrabold text-[var(--text-primary)]">
                    {RESUME_DOWNLOAD_NAME}
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 text-xs text-[var(--text-secondary)]">
                <div className="flex items-start gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
                  <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-coral-text)]" aria-hidden="true" />
                  <div>
                    <div className="font-bold text-[var(--text-primary)]">
                      4-Month Flutter Internship (Jun – Oct 2026)
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">
                      Derived Web Technologies · Shipped PilonMagic live GPS app
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                  <div>
                    <div className="font-bold text-[var(--text-primary)]">
                      MCA (GTU) · BCA (8.33/10 CGPA)
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">
                      Strong OOP, DSA, DBMS &amp; mobile architecture fundamentals
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <div>
                    <div className="font-bold text-[var(--text-primary)]">
                      Flutter · GetX · Riverpod · Firebase · SQLite
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">
                      4 key personal projects linked cleanly to GitHub source
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 pt-1">
                <a
                  href={RESUME_PDF_PATH}
                  download={RESUME_DOWNLOAD_NAME}
                  className="magnetic-btn pill-btn-primary inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent-coral)] px-5 py-3 text-xs font-bold text-white shadow-md hover:-translate-y-0.5 active:scale-95 no-underline"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </a>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs font-bold text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)] cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5 text-[var(--accent-coral-text)]" aria-hidden="true" />
                    <span>Full Screen</span>
                  </button>

                  <a
                    href={RESUME_PDF_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs font-bold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] no-underline"
                  >
                    <span>Open PDF</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Resume Sheet Preview */}
          <ScrollReveal delay={60} className="lg:col-span-7">
            <div className="surface-card overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-4 py-3 sm:px-6">
                <div className="flex items-center gap-2 text-xs">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  <span className="font-mono-label font-semibold text-[var(--text-primary)]">
                    Resume Preview
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-[11px] font-semibold text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    Expand
                  </button>
                  <a
                    href={RESUME_PDF_PATH}
                    download={RESUME_DOWNLOAD_NAME}
                    className="inline-flex items-center gap-1 rounded-full bg-[var(--text-primary)] px-3 py-1 text-[11px] font-bold text-[var(--bg-surface)] hover:opacity-90 no-underline"
                  >
                    <Download className="h-3 w-3" aria-hidden="true" />
                    <span>PDF</span>
                  </a>
                </div>
              </div>

              <div className="max-h-[540px] overflow-y-auto p-5 sm:p-8">
                <ResumeDocument compact />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
