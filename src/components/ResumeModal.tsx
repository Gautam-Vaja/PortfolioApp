import React, { useEffect, useRef } from 'react';
import { X, Printer, Mail, MapPin, Phone } from 'lucide-react';
import {
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
  EXPERIENCE_DATA,
  EDUCATION_DATA,
} from '../data/portfolio-data';
import { setScrollPaused } from '../hooks/useSmoothScroll';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      setScrollPaused(true);
    } else {
      if (dialog.open) {
        dialog.close();
      }
      setScrollPaused(false);
    }

    return () => {
      setScrollPaused(false);
    };
  }, [isOpen]);

  // Fallback light dismiss where dialog[closedby] is not natively supported
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as React.DialogHTMLAttributes<HTMLDialogElement>)}
      aria-labelledby="resume-title"
      onClose={onClose}
      className="portfolio-dialog"
    >
      {/* Top Control Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-4 py-3 sm:px-6 sm:py-3.5 print:hidden">
        <div className="flex min-w-0 items-center gap-2">
          <span className="hidden text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] sm:inline">
            Curriculum Vitae
          </span>
          <span className="hidden text-xs text-[var(--text-muted)] sm:inline">·</span>
          <span className="truncate text-xs font-mono-label font-semibold text-[var(--accent-coral-text)]">
            {PERSONAL_INFO.name}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)] cursor-pointer sm:px-3.5"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="sm:hidden">PDF</span>
            <span className="hidden sm:inline">Print / Save PDF</span>
          </button>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close resume"
            autoFocus
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer sm:h-8 sm:w-8"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Printable Document Body */}
      <div data-lenis-prevent className="flex-1 overflow-y-auto p-4 sm:p-10 print:p-0">
        <div className="mx-auto max-w-3xl space-y-6">
          {/* Header */}
          <div className="border-b border-[var(--border-subtle)] pb-5">
            <h1
              id="resume-title"
              className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl"
            >
              {PERSONAL_INFO.name}
            </h1>
            <p className="mt-1 text-sm font-bold text-[var(--accent-coral-text)]">
              {PERSONAL_INFO.titles.join(' | ')}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[var(--text-secondary)]">
              <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3 text-[var(--accent-coral-text)]" aria-hidden="true" />
                {PERSONAL_INFO.location}
              </span>
              <span className="flex items-center gap-1">
                <Phone className="h-3 w-3 text-[var(--accent-coral-text)]" aria-hidden="true" />
                {PERSONAL_INFO.phone}
              </span>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-1 text-[var(--text-primary)] hover:underline"
              >
                <Mail className="h-3 w-3 text-[var(--accent-coral-text)]" aria-hidden="true" />
                {PERSONAL_INFO.email}
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--accent-coral-text)] hover:underline"
              >
                github.com/{PERSONAL_INFO.githubUser}
              </a>
            </div>
          </div>

          {/* Summary */}
          <div>
            <h2 className="text-xs font-mono-label font-bold uppercase tracking-wider text-[var(--accent-coral-text)]">
              Summary
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              {PERSONAL_INFO.summary}
            </p>
          </div>

          {/* Experience */}
          <div>
            <h2 className="mb-3 text-xs font-mono-label font-bold uppercase tracking-wider text-[var(--accent-coral-text)]">
              Experience
            </h2>
            <div className="space-y-4">
              {EXPERIENCE_DATA.map((exp, idx) => (
                <div key={idx} className="border-l-2 border-[var(--accent-coral)] pl-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="text-sm font-bold text-[var(--text-primary)]">{exp.role}</h3>
                    <span className="text-xs font-mono-label text-[var(--text-muted)]">
                      {exp.duration}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-[var(--accent-coral-text)]">
                    {exp.company} {exp.location ? `· ${exp.location}` : ''}
                  </div>
                  <ul className="mt-2 space-y-1 text-xs text-[var(--text-secondary)]">
                    {exp.achievements.map((r, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-1.5">
                        <span className="mt-1 shrink-0 text-[var(--accent-coral-text)]">•</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Projects */}
          <div>
            <h2 className="mb-3 text-xs font-mono-label font-bold uppercase tracking-wider text-[var(--accent-coral-text)]">
              Selected Projects
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PROJECTS.map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3"
                >
                  <h3 className="text-xs font-bold text-[var(--text-primary)]">{proj.title}</h3>
                  <p className="mt-1 line-clamp-2 text-[11px] text-[var(--text-secondary)]">
                    {proj.description}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {proj.technologies.slice(0, 4).map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 py-0.5 text-[9px] font-mono-label text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <h2 className="mb-3 text-xs font-mono-label font-bold uppercase tracking-wider text-[var(--accent-coral-text)]">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SKILL_CATEGORIES.map((cat) => (
                <div
                  key={cat.id}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3"
                >
                  <div className="text-xs font-bold text-[var(--text-primary)]">{cat.title}</div>
                  <div className="mt-1 text-[11px] text-[var(--text-secondary)]">
                    {cat.skills.map((s) => s.name).join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="mb-3 text-xs font-mono-label font-bold uppercase tracking-wider text-[var(--accent-coral-text)]">
              Education
            </h2>
            <div className="space-y-3">
              {EDUCATION_DATA.map((edu, idx) => (
                <div
                  key={idx}
                  className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <div>
                    <div className="text-xs font-bold text-[var(--text-primary)]">{edu.degree}</div>
                    <div className="text-[11px] text-[var(--text-secondary)]">
                      {edu.institution} {edu.grade ? `(${edu.grade})` : ''}
                    </div>
                  </div>
                  <div className="mt-0.5 text-xs font-mono-label text-[var(--accent-coral-text)] sm:mt-0">
                    {edu.period}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
