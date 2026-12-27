import React from 'react';
import { ExternalLink } from 'lucide-react';
import { EXPERIENCE_DATA, RESUME_DATA } from '../data/portfolio-data';

interface ResumeDocumentProps {
  compact?: boolean;
}

export default function ResumeDocument({ compact = false }: ResumeDocumentProps) {
  const exp = EXPERIENCE_DATA[0];

  return (
    <div
      className={`mx-auto max-w-3xl text-[var(--text-primary)] ${
        compact ? 'space-y-4 text-[11px] sm:text-xs' : 'space-y-5 text-xs sm:text-[13px]'
      }`}
    >
      {/* Header matching uploaded CV */}
      <header className="text-center border-b border-[var(--border-subtle)] pb-4 space-y-1.5">
        <h2
          id={compact ? undefined : 'resume-title'}
          className={`font-extrabold tracking-wide text-[var(--text-primary)] ${
            compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'
          }`}
        >
          {RESUME_DATA.fullName}
        </h2>
        <p className="font-bold text-[var(--text-secondary)]">
          {RESUME_DATA.headline}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11px] text-[var(--text-secondary)]">
          <span>{RESUME_DATA.phone}</span>
          <span aria-hidden="true">•</span>
          <a
            href={`mailto:${RESUME_DATA.email}`}
            className="text-[var(--text-primary)] hover:underline"
          >
            {RESUME_DATA.email}
          </a>
          <span aria-hidden="true">•</span>
          <a
            href={RESUME_DATA.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-blue-700 dark:text-sky-400 hover:underline"
          >
            {RESUME_DATA.linkedinLabel}
          </a>
          <span aria-hidden="true">•</span>
          <a
            href={RESUME_DATA.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-blue-700 dark:text-sky-400 hover:underline"
          >
            {RESUME_DATA.githubLabel}
          </a>
        </div>
      </header>

      {/* Professional Summary */}
      <section className="space-y-1.5">
        <h3 className="border-b border-blue-900/25 dark:border-sky-400/30 pb-1 text-xs font-extrabold uppercase tracking-wider text-blue-900 dark:text-sky-300">
          Professional Summary
        </h3>
        <p className="leading-relaxed text-[var(--text-secondary)]">
          {RESUME_DATA.summary}
        </p>
      </section>

      {/* Work Experience */}
      <section className="space-y-2.5">
        <h3 className="border-b border-blue-900/25 dark:border-sky-400/30 pb-1 text-xs font-extrabold uppercase tracking-wider text-blue-900 dark:text-sky-300">
          Work Experience
        </h3>

        <div className="space-y-1.5">
          <div className="font-extrabold text-[var(--text-primary)]">{exp.company}</div>
          <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between">
            <span className="italic font-semibold text-[var(--text-primary)]">
              {exp.role} — 4-Month Internship
            </span>
            <span className="font-mono-label text-[11px] font-semibold text-[var(--text-muted)]">
              Jun 2026 – Oct 2026
            </span>
          </div>
          <ul className="list-disc pl-4 space-y-1 text-[var(--text-secondary)]">
            {exp.achievements.map((item) => (
              <li key={item} className="leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {exp.projectTitle && exp.projectAchievements && (
          <div className="space-y-1.5 pt-1">
            <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between">
              <span className="font-extrabold text-[var(--text-primary)]">
                {exp.projectTitle}
              </span>
              <span className="font-mono-label text-[11px] font-semibold text-[var(--text-muted)]">
                {exp.projectPeriod}
              </span>
            </div>
            <ul className="list-disc pl-4 space-y-1 text-[var(--text-secondary)]">
              {exp.projectAchievements.map((item) => (
                <li key={item} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Technical Skills */}
      <section className="space-y-1.5">
        <h3 className="border-b border-blue-900/25 dark:border-sky-400/30 pb-1 text-xs font-extrabold uppercase tracking-wider text-blue-900 dark:text-sky-300">
          Technical Skills
        </h3>
        <div className="space-y-1 leading-relaxed text-[var(--text-secondary)]">
          {RESUME_DATA.skillsRows.map((row) => (
            <div key={row.label}>
              <strong className="text-[var(--text-primary)]">{row.label}:</strong> {row.value}
            </div>
          ))}
        </div>
      </section>

      {/* Key Projects */}
      <section className="space-y-2.5">
        <h3 className="border-b border-blue-900/25 dark:border-sky-400/30 pb-1 text-xs font-extrabold uppercase tracking-wider text-blue-900 dark:text-sky-300">
          Key Projects
        </h3>
        <div className="space-y-2.5">
          {RESUME_DATA.keyProjects.map((proj) => (
            <div key={proj.name} className="space-y-1">
              <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                <span className="font-extrabold text-[var(--text-primary)]">{proj.name}</span>
                <span className="text-[var(--text-muted)]" aria-hidden="true">|</span>
                <span className="italic text-[var(--text-secondary)]">{proj.stack}</span>
                <span className="text-[var(--text-muted)]" aria-hidden="true">|</span>
                <a
                  href={proj.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 font-semibold text-blue-700 dark:text-sky-400 hover:underline"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
                </a>
              </div>
              <ul className="list-disc pl-4 space-y-0.5 text-[var(--text-secondary)]">
                {proj.bullets.map((b) => (
                  <li key={b} className="leading-relaxed">
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="space-y-1.5">
        <h3 className="border-b border-blue-900/25 dark:border-sky-400/30 pb-1 text-xs font-extrabold uppercase tracking-wider text-blue-900 dark:text-sky-300">
          Education
        </h3>
        <div className="space-y-1.5">
          {RESUME_DATA.education.map((edu) => (
            <div
              key={edu.title}
              className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between"
            >
              <div>
                <strong className="text-[var(--text-primary)]">{edu.title}</strong>
                <span className="text-[var(--text-secondary)]"> — {edu.detail}</span>
              </div>
              <span className="italic font-mono-label text-[11px] font-medium text-[var(--text-muted)] shrink-0">
                {edu.period}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
