import React from 'react';
import {
  Smartphone,
  Layers,
  Database,
  Cpu,
  MapPin,
  GraduationCap,
  Briefcase,
  Code2,
  CheckCircle2,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolio-data';
import { ScrollReveal, StaggerGrid, StaggerCard } from './ui/MotionPrimitives';

const PILLARS = [
  {
    icon: Smartphone,
    title: 'Cross-Platform UI',
    desc: 'Pixel-accurate Flutter widgets adapting gracefully across Android & iOS screens.',
    chips: ['Flutter', 'Dart', 'Material', 'Cupertino'],
    wash: 'wash-blue',
    iconBg: 'bg-sky-500/12 text-sky-600 dark:text-sky-400',
  },
  {
    icon: Layers,
    title: 'State & Navigation',
    desc: 'Predictable reactive stores with GetX and declarative deep-linking via GoRouter.',
    chips: ['GetX', 'GoRouter', 'OOP', 'Clean Arch'],
    wash: 'wash-violet',
    iconBg: 'bg-violet-500/12 text-violet-600 dark:text-violet-400',
  },
  {
    icon: Database,
    title: 'APIs & Offline Sync',
    desc: 'Type-safe REST integration using Dio/HTTP backed by SQLite & Firebase Firestore.',
    chips: ['REST APIs', 'Dio', 'SQLite', 'Firebase'],
    wash: 'wash-emerald',
    iconBg: 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400',
  },
  {
    icon: Cpu,
    title: 'iOS & Dev Tooling',
    desc: 'Xcode iOS Simulator validation, DevTools profiling, and Git/GitLab sprint workflows.',
    chips: ['Xcode', 'iOS Sim', 'GitLab', 'DevTools'],
    wash: 'wash-coral',
    iconBg: 'bg-orange-500/12 text-orange-600 dark:text-orange-400',
  },
];

const WORKFLOW_STEPS = [
  { num: '01', title: 'Scope', sub: 'Requirements & user flows' },
  { num: '02', title: 'UI Spec', sub: 'Responsive widget tree' },
  { num: '03', title: 'State & API', sub: 'GetX + Dio integration' },
  { num: '04', title: 'Offline DB', sub: 'SQLite & Firestore sync' },
  { num: '05', title: 'QA & Ship', sub: 'Android & iOS testing' },
];

export default function AboutBento() {
  return (
    <section id="about" className="py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
        {/* Section Header */}
        <ScrollReveal className="max-w-2xl space-y-2">
          <p className="text-xs font-mono-label font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
            01 / About Me
          </p>
          <h2 className="section-display-title font-extrabold tracking-tight text-[var(--text-primary)]">
            Cross-platform apps, from UI design to{' '}
            <span className="font-serif-italic text-[var(--accent-coral-text)]">
              store release.
            </span>
          </h2>
        </ScrollReveal>

        {/* Row 1: Editorial Bio + Profile Quick-Spec Card */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Bio Card */}
          <ScrollReveal className="lg:col-span-7 flex">
            <div className="surface-card wash-coral rounded-3xl p-5 sm:p-8 flex w-full flex-col justify-between space-y-4">
              <div className="space-y-4">
                <span className="inline-block rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-[11px] font-mono-label font-semibold text-[var(--accent-coral-text)]">
                  ENGINEERING PHILOSOPHY
                </span>
                <p className="text-base font-bold leading-relaxed text-[var(--text-primary)] sm:text-lg">
                  Flutter Developer and BCA graduate with hands-on experience building responsive, cross-platform mobile applications from concept to deployment.
                </p>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  During my internship at Derived Web Technologies Pvt. Ltd., I built production features with RESTful APIs, Firebase, SQLite, ownership PDF exports, and English/French localization — alongside independent projects spanning Gemini AI integration, real-time weather data, and social feeds.
                </p>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  I also bring foundational iOS experience running and testing Flutter builds on the iOS Simulator via Xcode and adapting interfaces with Cupertino widgets, grounded in OOP and data structures.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Profile Spec Table Card */}
          <ScrollReveal delay={0.08} className="lg:col-span-5 flex">
            <div className="surface-card rounded-3xl p-5 sm:p-7 flex w-full flex-col justify-between">
              <div className="flex items-center gap-3.5 border-b border-[var(--border-subtle)] pb-4">
                <img
                  src="/assets/avatar_clean.jpg"
                  alt="Gautam Vaja portrait"
                  width={52}
                  height={52}
                  className="h-13 w-13 shrink-0 rounded-2xl object-cover border border-[var(--border-subtle)]"
                />
                <div className="min-w-0">
                  <h3 className="text-base font-extrabold text-[var(--text-primary)] truncate">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="text-xs font-medium text-[var(--text-muted)]">
                    Flutter Developer · Mobile Engineer
                  </p>
                </div>
              </div>

              <dl className="mt-4 divide-y divide-[var(--border-subtle)] text-xs">
                <div className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                  <dt className="flex shrink-0 items-center gap-2 font-semibold text-[var(--text-muted)]">
                    <MapPin className="h-3.5 w-3.5 text-[var(--accent-coral-text)]" aria-hidden="true" />
                    Location
                  </dt>
                  <dd className="font-semibold text-[var(--text-primary)] sm:text-right">
                    {PERSONAL_INFO.location}
                  </dd>
                </div>
                <div className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                  <dt className="flex shrink-0 items-center gap-2 font-semibold text-[var(--text-muted)]">
                    <GraduationCap className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                    Education
                  </dt>
                  <dd className="font-semibold text-[var(--text-primary)] sm:text-right">
                    {PERSONAL_INFO.educationSummary}
                  </dd>
                </div>
                <div className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                  <dt className="flex shrink-0 items-center gap-2 font-semibold text-[var(--text-muted)]">
                    <Briefcase className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" aria-hidden="true" />
                    Experience
                  </dt>
                  <dd className="font-semibold text-[var(--text-primary)] sm:text-right">
                    Derived Web Technologies
                  </dd>
                </div>
                <div className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                  <dt className="flex shrink-0 items-center gap-2 font-semibold text-[var(--text-muted)]">
                    <Code2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    Core Stack
                  </dt>
                  <dd className="font-semibold text-[var(--text-primary)] sm:text-right">
                    Flutter · Dart · Firebase · SQLite
                  </dd>
                </div>
                <div className="flex flex-col gap-1 pt-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                  <dt className="flex shrink-0 items-center gap-2 font-semibold text-[var(--text-muted)]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    Status
                  </dt>
                  <dd className="font-semibold text-emerald-600 dark:text-emerald-400 sm:text-right">
                    Open to full-time roles
                  </dd>
                </div>
              </dl>
            </div>
          </ScrollReveal>
        </div>

        {/* Row 2: 4 Feature Pillar Cards */}
        <StaggerGrid className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <StaggerCard key={pillar.title} className="flex">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className={`surface-card ${pillar.wash} flex w-full flex-col justify-between space-y-4 rounded-2xl p-5`}
                >
                  <div className="space-y-2.5">
                    <div className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${pillar.iconBg}`}>
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                    <h3 className="text-sm font-extrabold text-[var(--text-primary)]">
                      {pillar.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      {pillar.desc}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {pillar.chips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-[10px] font-mono-label font-medium text-[var(--text-secondary)]"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </StaggerCard>
            );
          })}
        </StaggerGrid>

        {/* Row 3: Workflow Strip + Architecture Hub */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* 5-Step Process Strip */}
          <ScrollReveal className="lg:col-span-6 flex">
            <div className="surface-card flex w-full flex-col justify-between rounded-3xl p-5 sm:p-6">
              <div>
                <p className="text-[11px] font-mono-label font-semibold uppercase tracking-wider text-[var(--accent-coral-text)]">
                  Delivery Cadence
                </p>
                <h3 className="mt-1 text-base font-extrabold text-[var(--text-primary)]">
                  How I take an app from idea to release
                </h3>
              </div>

              <ol className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                {WORKFLOW_STEPS.map((step, idx) => (
                  <motion.li
                    key={step.num}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.18 }}
                    className={`rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3 ${
                      idx === WORKFLOW_STEPS.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                    }`}
                  >
                    <div className="text-[11px] font-mono-label font-bold text-[var(--accent-coral-text)]">
                      {step.num}
                    </div>
                    <div className="mt-1 text-xs font-extrabold text-[var(--text-primary)]">
                      {step.title}
                    </div>
                    <div className="mt-0.5 text-[11px] leading-snug text-[var(--text-muted)]">
                      {step.sub}
                    </div>
                  </motion.li>
                ))}
              </ol>
            </div>
          </ScrollReveal>

          {/* Hub & Architecture Summary Card */}
          <ScrollReveal delay={0.08} className="lg:col-span-6 flex">
            <div className="surface-card wash-amber flex w-full flex-col items-center gap-6 rounded-3xl p-5 sm:flex-row sm:p-6">
              {/* Compact Core Hub Diagram */}
              <div className="relative flex h-40 w-44 shrink-0 items-center justify-center" aria-hidden="true">
                <div className="pulse-ring-slow absolute h-28 w-28 rounded-full border border-dashed border-[var(--border-strong)]" />
                <div className="z-10 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--text-primary)] text-xs font-extrabold text-[var(--bg-surface)] shadow-md">
                  Flutter
                </div>
                <span className="absolute top-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-[10px] font-bold text-[var(--text-primary)] shadow-xs">
                  GetX
                </span>
                <span className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-[10px] font-bold text-[var(--text-primary)] shadow-xs">
                  REST
                </span>
                <span className="absolute bottom-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-[10px] font-bold text-[var(--text-primary)] shadow-xs">
                  SQLite
                </span>
                <span className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-[10px] font-bold text-[var(--text-primary)] shadow-xs">
                  Xcode
                </span>
              </div>

              <div className="space-y-2 text-center sm:text-left">
                <p className="text-[11px] font-mono-label font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  Clean Architecture Focus
                </p>
                <h3 className="text-base font-extrabold text-[var(--text-primary)]">
                  Built for speed, offline resilience &amp; maintainability
                </h3>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {PERSONAL_INFO.philosophy}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
