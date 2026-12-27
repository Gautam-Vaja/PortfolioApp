import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Eye,
  CheckCircle2,
  MapPin,
  QrCode,
  Search,
  FileDown,
  Wifi,
  BatteryCharging,
  Navigation,
  FileText,
  ScanLine,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolio-data';
import { Project } from '../types/portfolio';
import { ScrollReveal } from './ui/MotionPrimitives';

interface MobileAppsShowcaseProps {
  onSelectProject: (project: Project) => void;
}

const WASH_CLASSES = [
  'wash-coral',
  'wash-blue',
  'wash-violet',
  'wash-emerald',
  'wash-amber',
];

function PhoneShell({
  bgClass,
  children,
}: {
  bgClass: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`mx-auto flex aspect-[9/17.6] w-full max-w-[228px] flex-col justify-between overflow-hidden rounded-[34px] border-[6px] border-[#181b28] p-2.5 shadow-[0_22px_46px_-14px_rgba(18,20,38,0.34)] ${bgClass}`}
    >
      {/* iOS Status Bar + Dynamic Island */}
      <div className="flex items-center justify-between px-1.5 pb-1.5 pt-0.5 text-[9px] font-semibold">
        <span>9:41</span>
        <div className="h-3.5 w-16 rounded-full bg-black" aria-hidden="true" />
        <div className="flex items-center gap-1" aria-hidden="true">
          <Wifi className="h-2.5 w-2.5" />
          <BatteryCharging className="h-2.5 w-2.5" />
        </div>
      </div>

      {/* Main App Content + Bottom Bar */}
      <div className="flex min-h-0 flex-1 flex-col justify-between">
        {children}
      </div>

      {/* Home Indicator */}
      <div className="mx-auto mt-1.5 h-1 w-20 shrink-0 rounded-full bg-current opacity-25" />
    </div>
  );
}

/* 1. PILONMAGIC REAL MOBILE SCREEN */
function PilonMagicScreen() {
  const [tab, setTab] = useState<'track' | 'scan' | 'reports'>('track');
  const [lang, setLang] = useState<'EN' | 'FR'>('EN');

  return (
    <PhoneShell bgClass="bg-[#0d1018] text-white">
      <div className="flex min-h-0 flex-1 flex-col space-y-2">
        <div className="flex items-center justify-between px-0.5">
          <div className="flex items-center gap-1.5">
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#ea4e2c] text-[9px] font-extrabold">
              P
            </span>
            <span className="text-[11px] font-extrabold tracking-tight">PilonMagic</span>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setLang((l) => (l === 'EN' ? 'FR' : 'EN'))}
              className="rounded border border-white/15 bg-white/10 px-1.5 py-0.5 text-[8px] font-mono-label font-bold text-orange-300 cursor-pointer"
              title="Toggle EN / FR localization"
            >
              {lang}
            </button>
            <span className="rounded-full bg-emerald-500/20 px-1.5 py-0.5 text-[8px] font-mono-label font-bold text-emerald-300">
              LIVE
            </span>
          </div>
        </div>

        {tab === 'track' && (
          <>
            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-2 py-1.5 text-[9px] text-slate-400">
              <span className="flex items-center gap-1.5 truncate">
                <Search className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
                <span>{lang === 'EN' ? 'Search VIN or Asset...' : 'Chercher NIV / Actif...'}</span>
              </span>
              <QrCode className="h-3 w-3 text-orange-400 shrink-0" aria-hidden="true" />
            </div>

            <div className="relative h-21 overflow-hidden rounded-xl border border-white/10 bg-[#131926] p-2">
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, #334155 1px, transparent 1px), linear-gradient(to bottom, #334155 1px, transparent 1px)',
                  backgroundSize: '16px 16px',
                }}
              />
              <svg viewBox="0 0 200 90" className="absolute inset-0 h-full w-full" aria-hidden="true">
                <path
                  d="M 22 68 Q 75 24, 118 48 T 176 26"
                  fill="none"
                  stroke="#fb923c"
                  strokeWidth="2.5"
                  strokeDasharray="4 3"
                />
                <circle cx="176" cy="26" r="7" fill="rgba(234,78,44,0.3)" />
                <circle cx="176" cy="26" r="3.5" fill="#ea4e2c" />
              </svg>
              <div className="relative z-10 flex items-center justify-between text-[8px]">
                <span className="rounded bg-black/65 px-1.5 py-0.5 font-mono-label text-slate-200 backdrop-blur-xs">
                  21.52° N · 70.45° E
                </span>
                <span className="inline-flex items-center gap-0.5 rounded bg-emerald-500/20 px-1.5 py-0.5 font-bold text-emerald-300">
                  <Navigation className="h-2 w-2" aria-hidden="true" />
                  42 km/h
                </span>
              </div>
              <div className="absolute bottom-1.5 left-2 z-10 rounded bg-black/65 px-1.5 py-0.5 text-[8px] text-slate-300">
                {lang === 'EN' ? 'Ahmedabad Sector 4' : 'Secteur 4 · En route'}
              </div>
            </div>

            <div className="rounded-xl bg-gradient-to-br from-[#ff5e36] to-[#ea4e2c] p-2.5 text-white shadow-md">
              <div className="flex items-center justify-between text-[8px] font-semibold uppercase tracking-wider text-white/85">
                <span>{lang === 'EN' ? 'Asset #PLN-4829' : 'Actif #PLN-4829'}</span>
                <MapPin className="h-2.5 w-2.5" aria-hidden="true" />
              </div>
              <div className="mt-0.5 text-xs font-extrabold">
                {lang === 'EN' ? 'Active Transit' : 'Transit Actif'}
              </div>
              <div className="mt-1 flex items-center justify-between text-[9px] text-white/90">
                <span>VIN: 1HGCR2F8</span>
                <span className="rounded bg-black/20 px-1.5 py-0.5 text-[8px] font-bold">
                  94% Bat
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-2.5 py-1.5 text-[9px]">
              <span className="text-slate-300">
                {lang === 'EN' ? 'Ownership PDF' : 'Rapport PDF'}
              </span>
              <span className="inline-flex items-center gap-1 font-bold text-orange-300">
                <FileDown className="h-2.5 w-2.5" aria-hidden="true" />
                {lang === 'EN' ? 'Export' : 'Exporter'}
              </span>
            </div>
          </>
        )}

        {tab === 'scan' && (
          <div className="flex flex-1 flex-col justify-between space-y-2.5">
            <div className="relative flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-orange-400/40 bg-[#121622] p-3">
              <div className="relative flex h-28 w-28 items-center justify-center rounded-xl border-2 border-orange-500/70 bg-black/40">
                <QrCode className="h-14 w-14 text-orange-400" aria-hidden="true" />
                <div className="absolute inset-x-2 top-1/2 h-0.5 bg-orange-400 shadow-[0_0_8px_#fb923c]" />
              </div>
              <span className="mt-2.5 text-[10px] font-mono-label text-emerald-400">
                VIN #1HGCR2F84HA VERIFIED
              </span>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-[10px]">
              <div className="font-bold text-white">Excavator Unit 04</div>
              <div className="text-slate-400">GetX State · REST Synced</div>
            </div>
          </div>
        )}

        {tab === 'reports' && (
          <div className="flex flex-1 flex-col space-y-2 text-[10px]">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
              <div className="text-[9px] font-mono-label uppercase text-orange-300">
                {lang === 'EN' ? 'Ownership Report' : 'Certificat PDF'}
              </div>
              <div className="mt-1 text-xs font-extrabold">Asset_4829_{lang}.pdf</div>
              <div className="mt-2 flex items-center justify-between text-slate-300">
                <span>1,420 km logged</span>
                <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-emerald-300">
                  Ready
                </span>
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-2.5 flex justify-between">
              <span className="text-slate-400">Localization</span>
              <span className="font-bold text-white">
                {lang === 'EN' ? 'English (Active)' : 'Français (Actif)'}
              </span>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-2.5 flex justify-between">
              <span className="text-slate-400">Last Sync</span>
              <span className="font-bold text-emerald-400">Just now</span>
            </div>
          </div>
        )}
      </div>

      <div className="mt-2 grid grid-cols-3 gap-1 rounded-2xl border border-white/10 bg-white/5 p-1 text-[9px] font-bold">
        {[
          { id: 'track', label: lang === 'EN' ? 'Track' : 'Carte', icon: MapPin },
          { id: 'scan', label: 'Scan', icon: ScanLine },
          { id: 'reports', label: lang === 'EN' ? 'Reports' : 'Rapports', icon: FileText },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as 'track' | 'scan' | 'reports')}
              className={`flex flex-col items-center gap-0.5 rounded-xl py-1.5 transition-colors cursor-pointer ${
                active ? 'bg-[#ea4e2c] text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Icon className="h-3 w-3" aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </PhoneShell>
  );
}

function ScreenshotDeviceFrame({
  project,
  screenIndex,
  onSelectScreen,
  onInspect,
}: {
  project: Project;
  screenIndex: number;
  onSelectScreen: (idx: number) => void;
  onInspect: () => void;
}) {
  const screenshots = project.screenshots;

  if (!screenshots || screenshots.length === 0) {
    return (
      <div className="w-full max-w-[228px]">
        <PilonMagicScreen />
      </div>
    );
  }

  const safeIdx = Math.min(screenIndex, screenshots.length - 1);
  const current = screenshots[safeIdx];

  if (project.frameType === 'desktop') {
    return (
      <div className="w-full max-w-[340px] space-y-2.5">
        <div className="overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#141923] shadow-[0_20px_42px_-14px_rgba(18,20,38,0.32)]">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#1c2331] px-3 py-2">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </div>
            <span className="truncate px-2 text-[10px] font-mono-label font-semibold text-slate-300">
              {project.title} · {current.label}
            </span>
            <button
              type="button"
              onClick={onInspect}
              aria-label={`Enlarge ${project.title} ${current.label} screenshot`}
              className="rounded p-1 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <Eye className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>
          <button
            type="button"
            onClick={onInspect}
            aria-label={`Inspect ${project.title} UI screenshot`}
            className="block w-full bg-[#e6eef3] cursor-pointer"
          >
            <img
              src={current.src}
              alt={`${project.title} — ${current.label} UI`}
              className="aspect-[16/10] w-full object-contain object-center"
              loading="lazy"
              decoding="async"
            />
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-1.5">
          {screenshots.map((shot, idx) => (
            <button
              key={shot.src}
              type="button"
              onClick={() => onSelectScreen(idx)}
              aria-pressed={idx === safeIdx}
              className={`rounded-full px-2.5 py-1 text-[10px] font-semibold transition-colors cursor-pointer ${
                idx === safeIdx
                  ? 'bg-[var(--text-primary)] text-[var(--bg-surface)]'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
              }`}
            >
              {shot.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[228px] space-y-2.5">
      <div className="relative mx-auto aspect-[9/19.3] w-full overflow-hidden rounded-[30px] border-[6px] border-[#181b28] bg-[#0b0e17] shadow-[0_22px_46px_-14px_rgba(18,20,38,0.34)]">
        <button
          type="button"
          onClick={onInspect}
          aria-label={`Enlarge ${project.title} — ${current.label} screenshot`}
          className="block h-full w-full cursor-pointer"
        >
          <img
            src={current.src}
            alt={`${project.title} — ${current.label} UI screenshot`}
            className="h-full w-full object-cover object-top"
            loading="lazy"
            decoding="async"
          />
        </button>
      </div>

      {/* Interactive Screen Tabs for this Repo */}
      <div className="flex flex-wrap justify-center gap-1">
        {screenshots.map((shot, idx) => (
          <button
            key={shot.src}
            type="button"
            onClick={() => onSelectScreen(idx)}
            aria-pressed={idx === safeIdx}
            className={`rounded-full px-2.5 py-1 text-[10px] font-semibold transition-colors cursor-pointer ${
              idx === safeIdx
                ? 'bg-[var(--accent-coral)] text-white shadow-xs'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
            }`}
          >
            {shot.label}
          </button>
        ))}
      </div>
      {current.caption && (
        <p className="px-1 text-center text-[10px] leading-snug text-[var(--text-muted)]">
          {current.caption}
        </p>
      )}
    </div>
  );
}

export default function MobileAppsShowcase({ onSelectProject }: MobileAppsShowcaseProps) {
  const mobileProjects = PROJECTS.filter((p) => p.id !== 'ai-assistant');
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedScreens, setSelectedScreens] = useState<Record<string, number>>({});
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const getScreenIdx = (projectId: string) => selectedScreens[projectId] ?? 0;
  const setScreenIdx = (projectId: string, idx: number) => {
    setSelectedScreens((prev) => ({ ...prev, [projectId]: idx }));
  };

  // 11. Desktop sticky phone follows the project card currently being read
  useEffect(() => {
    const cards = cardRefs.current.filter((el): el is HTMLElement => el !== null);
    if (cards.length === 0) return;

    let rafId = 0;

    const pickClosestCard = () => {
      rafId = 0;
      const midY = window.innerHeight * 0.45;
      let bestIdx = 0;
      let bestDist = Infinity;

      for (let i = 0; i < cards.length; i++) {
        const rect = cards[i].getBoundingClientRect();
        const center = rect.top + rect.height * 0.5;
        const dist = Math.abs(center - midY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      }
      setActiveIndex(bestIdx);
    };

    const observer = new IntersectionObserver(
      () => {
        if (!rafId) rafId = requestAnimationFrame(pickClosestCard);
      },
      { threshold: [0.2, 0.5, 0.8] }
    );

    cards.forEach((c) => observer.observe(c));
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(pickClosestCard);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const activeProject = mobileProjects[activeIndex] || mobileProjects[0];

  return (
    <section id="projects" className="py-14 sm:py-20 lg:py-24 border-t border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8 sm:space-y-10">
        {/* Section Header */}
        <ScrollReveal className="max-w-2xl space-y-2">
          <p className="text-xs font-mono-label font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
            02 / GitHub Projects &amp; App Screens
          </p>
          <h2 className="section-display-title font-extrabold tracking-tight text-[var(--text-primary)]">
            Apps &amp; UIs I&apos;ve{' '}
            <span className="font-serif-italic text-[var(--accent-coral-text)]">
              built and shipped.
            </span>
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Real UI screenshots captured directly from my GitHub repositories alongside production internship work across Flutter, Firebase, SQLite, and Java Swing.
          </p>
        </ScrollReveal>

        {/* Desktop 2-Column Sticky Showcase + Mobile Inline Fallback */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Stacked Project Cards */}
          <div className="space-y-8 lg:col-span-8">
            {mobileProjects.map((project, index) => {
              const wash = WASH_CLASSES[index % WASH_CLASSES.length];
              const indexLabel = `0${index + 1}`;
              const isCurrent = index === activeIndex;
              const currentScreenIdx = getScreenIdx(project.id);

              return (
                <ScrollReveal key={project.id} delay={index * 60}>
                  <article
                    ref={(el) => {
                      cardRefs.current[index] = el;
                    }}
                    className="space-y-6"
                  >
                    <div
                      className={`surface-card spotlight-card ${wash} min-w-0 rounded-3xl p-5 sm:p-8 space-y-4 transition-all duration-300 ${
                        isCurrent ? 'lg:ring-1 lg:ring-[var(--border-strong)]' : ''
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2.5 text-xs">
                        <span className="font-mono-label font-bold text-[var(--text-muted)]">
                          {indexLabel}
                        </span>
                        <span
                          className="rounded-full px-2.5 py-0.5 text-[10px] font-mono-label font-bold uppercase tracking-wider text-white"
                          style={{
                            backgroundColor:
                              project.accentColor === '#C6FF5E' ? '#059669' : project.accentColor,
                          }}
                        >
                          {project.badge}
                        </span>
                        <span className="text-[11px] font-medium text-[var(--text-muted)]">
                          {project.category === 'desktop' ? 'Java Desktop GUI' : 'Android & iOS'}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                          {project.title}
                        </h3>
                        <p className="mt-0.5 text-xs font-semibold text-[var(--text-muted)]">
                          {project.subtitle}
                        </p>
                      </div>

                      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.longDescription}
                      </p>

                      <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                        {project.features.slice(0, 4).map((feature) => (
                          <li key={feature} className="flex items-start gap-2">
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-coral-text)]"
                              aria-hidden="true"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Inline GitHub UI Screenshot Thumbnail Strip */}
                      {project.screenshots && project.screenshots.length > 0 && (
                        <div className="space-y-2 pt-1">
                          <div className="flex items-center justify-between text-[10px] font-mono-label uppercase tracking-wider text-[var(--text-muted)]">
                            <span>Captured App UI Screens ({project.screenshots.length})</span>
                            <button
                              type="button"
                              onClick={() => onSelectProject(project)}
                              className="font-semibold text-[var(--accent-coral-text)] hover:underline cursor-pointer"
                            >
                              Full Gallery
                            </button>
                          </div>
                          <div className="flex gap-2.5 overflow-x-auto pb-1">
                            {project.screenshots.map((shot, sIdx) => {
                              const isSelected = currentScreenIdx === sIdx;
                              return (
                                <button
                                  key={shot.src}
                                  type="button"
                                  onClick={() => {
                                    setScreenIdx(project.id, sIdx);
                                    setActiveIndex(index);
                                  }}
                                  aria-label={`View ${project.title} ${shot.label} screen`}
                                  aria-pressed={isSelected}
                                  className={`group flex shrink-0 flex-col items-center gap-1 rounded-xl border p-1.5 transition-all cursor-pointer ${
                                    isSelected
                                      ? 'border-[var(--accent-coral)] bg-[var(--bg-surface)] shadow-sm ring-1 ring-[var(--accent-coral)]'
                                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 hover:border-[var(--border-strong)]'
                                  }`}
                                >
                                  <img
                                    src={shot.src}
                                    alt={`${project.title} — ${shot.label}`}
                                    className={`rounded-lg object-cover object-top ${
                                      project.frameType === 'desktop'
                                        ? 'h-16 w-26 bg-[#e6eef3] object-contain'
                                        : 'h-24 w-12 sm:h-28 sm:w-14'
                                    }`}
                                    loading="lazy"
                                    decoding="async"
                                  />
                                  <span className="text-[10px] font-semibold text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]">
                                    {shot.label}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 pt-2">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="magnetic-btn inline-flex items-center gap-1.5 rounded-xl bg-[var(--text-primary)] px-4 py-2.5 text-xs font-bold text-[var(--bg-surface)] hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Inspect App &amp; UI</span>
                        </button>

                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-bold text-[var(--text-primary)] transition-all hover:-translate-y-0.5 hover:border-[var(--text-primary)] no-underline"
                          >
                            <span>GitHub Source</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs font-semibold text-[var(--text-muted)]">
                            Private GitLab (Internship)
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Inline Preview on Mobile/Tablet (< lg) */}
                    <div className="flex flex-col items-center lg:hidden">
                      <ScreenshotDeviceFrame
                        project={project}
                        screenIndex={currentScreenIdx}
                        onSelectScreen={(sIdx) => setScreenIdx(project.id, sIdx)}
                        onInspect={() => onSelectProject(project)}
                      />
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--text-muted)] transition-colors hover:text-[var(--accent-coral-text)] cursor-pointer"
                      >
                        <span>Tap screen or tabs · Open full gallery</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>

          {/* 11. Desktop Sticky Side Preview synchronized to active project card */}
          <div className="hidden lg:flex lg:col-span-4 lg:sticky lg:top-20 flex-col items-center">
            <div key={activeProject.id} className="phone-screen-enter flex w-full justify-center">
              <ScreenshotDeviceFrame
                project={activeProject}
                screenIndex={getScreenIdx(activeProject.id)}
                onSelectScreen={(sIdx) => setScreenIdx(activeProject.id, sIdx)}
                onInspect={() => onSelectProject(activeProject)}
              />
            </div>

            {/* Project Switcher Dots + Active Title */}
            <div className="mt-4 flex flex-col items-center gap-2 text-center">
              <div className="flex items-center gap-1.5" role="group" aria-label="Active project preview">
                {mobileProjects.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Show ${p.title} screen`}
                    aria-pressed={idx === activeIndex}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === activeIndex
                        ? 'w-6 bg-[var(--accent-coral)]'
                        : 'w-2 bg-[var(--border-strong)] hover:bg-[var(--text-muted)]'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => onSelectProject(activeProject)}
                className="inline-flex items-center gap-1 text-xs font-bold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-coral-text)] cursor-pointer"
              >
                <span>{activeProject.title}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span className="text-[11px] text-[var(--text-muted)]">
                Syncs as you scroll · Tap screen to enlarge
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
