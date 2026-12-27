import React from 'react';
import { Briefcase, GraduationCap, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE_DATA, EDUCATION_DATA } from '../data/portfolio-data';
import { ScrollReveal } from './ui/MotionPrimitives';

export default function ExperienceTimeline() {
  const internship = EXPERIENCE_DATA[0];

  return (
    <section id="experience" className="py-14 sm:py-20 lg:py-24 border-t border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8 sm:space-y-10">
        {/* Section Header */}
        <ScrollReveal className="max-w-2xl space-y-2">
          <p className="text-xs font-mono-label font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
            04 / Career &amp; Academics
          </p>
          <h2 className="section-display-title font-extrabold tracking-tight text-[var(--text-primary)]">
            Where I&apos;ve{' '}
            <span className="font-serif-italic text-[var(--accent-coral-text)]">
              worked &amp; studied.
            </span>
          </h2>
        </ScrollReveal>

        {/* Timeline Rows */}
        <div className="space-y-6 border-l-2 border-[var(--border-subtle)] pl-4 sm:pl-6 lg:border-l-0 lg:pl-0">
          {/* 1. Internship Experience Row */}
          <ScrollReveal>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="lg:col-span-3 flex items-start gap-3 pt-1">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent-coral-text)] shadow-xs">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-extrabold text-[var(--text-primary)]">
                    {internship.duration}
                  </div>
                  <div className="text-xs text-[var(--text-muted)]">
                    {internship.location}
                  </div>
                </div>
              </div>

              <div className="surface-card wash-coral min-w-0 rounded-3xl p-5 sm:p-7 lg:col-span-9 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-extrabold text-[var(--text-primary)]">
                      {internship.role}
                    </h3>
                    <p className="text-xs font-semibold text-[var(--text-muted)]">
                      {internship.company}
                    </p>
                  </div>
                  <span className="rounded-full bg-emerald-500/12 px-3 py-1 text-[11px] font-mono-label font-bold text-emerald-700 dark:text-emerald-300">
                    {internship.type}
                  </span>
                </div>

                <ul className="space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {internship.achievements.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-coral-text)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {internship.projectTitle && internship.projectAchievements && (
                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-[var(--text-primary)]">
                        {internship.projectTitle}
                      </span>
                      <span className="text-[11px] font-mono-label text-[var(--text-muted)]">
                        {internship.projectPeriod}
                      </span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                      {internship.projectAchievements.map((pa) => (
                        <li key={pa} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-coral)]" />
                          <span>{pa}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {internship.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* 2. Education Rows */}
          {EDUCATION_DATA.map((edu, idx) => (
            <ScrollReveal key={edu.degree} delay={idx * 0.04}>
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div className="lg:col-span-3 flex items-start gap-3 pt-1">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sky-600 dark:text-sky-400 shadow-xs">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-[var(--text-primary)]">
                      {edu.period}
                    </div>
                    <div className="text-xs text-[var(--text-muted)]">{edu.status}</div>
                  </div>
                </div>

                <div className="surface-card min-w-0 rounded-3xl p-5 sm:p-6 lg:col-span-9 space-y-2.5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-extrabold text-[var(--text-primary)]">
                        {edu.degree}
                      </h3>
                      <p className="text-xs font-medium text-[var(--text-muted)]">
                        {edu.institution}
                      </p>
                    </div>
                    {edu.grade && (
                      <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-1 text-[11px] font-mono-label font-bold text-[var(--text-primary)]">
                        {edu.grade}
                      </span>
                    )}
                  </div>

                  {edu.description && (
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      {edu.description}
                    </p>
                  )}

                  {edu.keyAreas && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {edu.keyAreas.map((area) => (
                        <span
                          key={area}
                          className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
