import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  FileText,
  MapPin,
  Smartphone,
  Sparkles,
  CloudSun,
  PieChart,
  Wifi,
  BatteryCharging,
  Navigation,
  QrCode,
  Search,
  Send,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolio-data';
import { scrollToTarget } from '../hooks/useSmoothScroll';

interface HeroShowcaseProps {
  onOpenResume: () => void;
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const PREVIEW_SCREENS = [
  {
    id: 'pilonmagic',
    name: 'PilonMagic GPS',
    tag: 'Live Production',
    accent: '#ea4e2c',
  },
  {
    id: 'gemini',
    name: 'Gemini AI Chat',
    tag: 'Offline SQLite',
    accent: '#7c3aed',
  },
  {
    id: 'weather',
    name: 'Weather Monitor',
    tag: '7-Day Forecast',
    accent: '#0284c7',
  },
  {
    id: 'expense',
    name: 'Expense Tracker',
    tag: 'Budget Charts',
    accent: '#059669',
  },
] as const;

const FLOATING_CHIPS = [
  { label: 'Flutter & Dart', dot: 'bg-[#0284c7]' },
  { label: 'GetX · REST API', dot: 'bg-[#ea4e2c]' },
  { label: 'Firebase · SQLite', dot: 'bg-[#059669]' },
  { label: 'Xcode · iOS Sim', dot: 'bg-[#7c3aed]' },
];

export default function HeroShowcase({ onOpenResume }: HeroShowcaseProps) {
  const [activePreview, setActivePreview] = useState<number>(0);
  const [isHoveringPhone, setIsHoveringPhone] = useState(false);
  const current = PREVIEW_SCREENS[activePreview];

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || isHoveringPhone) return;

    const timer = window.setInterval(() => {
      setActivePreview((prev) => (prev + 1) % PREVIEW_SCREENS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isHoveringPhone]);

  return (
    <section
      id="top"
      className="hero-pastel-wash relative overflow-hidden pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Intro & CTAs */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            {/* Availability & Avatar Pill */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-1.5 pl-1.5 pr-3.5 shadow-sm sm:pr-4"
            >
              <img
                src="/assets/avatar_clean.jpg"
                alt="Gautam Vaja"
                width={28}
                height={28}
                className="h-7 w-7 shrink-0 rounded-full object-cover"
              />
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-emerald-500 pulse-ring-slow"
                aria-hidden="true"
              />
              <span className="truncate text-[11px] font-semibold text-[var(--text-secondary)] sm:text-xs">
                Open to Flutter &amp; Mobile Roles · {PERSONAL_INFO.location}
              </span>
            </motion.div>

            {/* Signature Dual-Treatment Hero Name */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.06, ease: EASE_OUT }}
            >
              <h1 className="hero-display-title font-extrabold tracking-tight text-[var(--text-primary)]">
                <span className="block">Gautam</span>
                <span className="hero-outline-name block">Vaja</span>
              </h1>
            </motion.div>

            {/* Role Highlight Line */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: EASE_OUT }}
              className="flex flex-wrap items-center gap-2 text-sm font-bold text-[var(--text-primary)] sm:text-base"
            >
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-coral-soft)] px-2.5 py-1 text-[11px] font-mono-label font-bold text-[var(--accent-coral-text)] sm:text-xs">
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                FLUTTER DEVELOPER
              </span>
              <span className="text-[var(--text-muted)]" aria-hidden="true">·</span>
              <span>Mobile Application Engineer (Android &amp; iOS)</span>
            </motion.div>

            {/* Crisp Value Proposition */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: EASE_OUT }}
              className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base"
            >
              I design and build responsive, cross-platform mobile applications from concept to deployment — combining clean Flutter UI, GetX state management, REST APIs, Firebase, SQLite offline persistence, and Gemini AI.
            </motion.p>

            {/* Primary & Secondary Action Pills */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: EASE_OUT }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget('#projects', { offset: -72 });
                }}
                className="pill-btn-primary inline-flex items-center gap-2 rounded-full bg-[var(--accent-coral)] px-5 py-2.5 text-sm font-bold text-white shadow-md transition-transform hover:-translate-y-0.5 active:scale-95 no-underline sm:px-6 sm:py-3"
              >
                <span>Explore Apps</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-bold text-[var(--text-primary)] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[var(--text-primary)] active:scale-95 cursor-pointer sm:px-6 sm:py-3"
              >
                <FileText className="h-4 w-4 text-[var(--accent-coral-text)]" aria-hidden="true" />
                <span>View Resume</span>
              </button>
            </motion.div>

            {/* Compact Tech Chips on Mobile (< sm) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="grid grid-cols-2 gap-2 pt-1 sm:hidden"
            >
              {FLOATING_CHIPS.map((chip) => (
                <div
                  key={chip.label}
                  className="surface-card flex items-center gap-2 rounded-xl px-3 py-2 text-[11px] font-bold text-[var(--text-primary)]"
                >
                  <span className={`h-2 w-2 shrink-0 rounded-full ${chip.dot}`} aria-hidden="true" />
                  <span className="truncate">{chip.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Interactive Tall Smartphone Showcase with Floating Badges */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.14, ease: EASE_OUT }}
            className="lg:col-span-5 flex flex-col items-center"
            onMouseEnter={() => setIsHoveringPhone(true)}
            onMouseLeave={() => setIsHoveringPhone(false)}
          >
            <div className="relative mx-auto w-full max-w-[316px] sm:max-w-[340px]">
              {/* Floating Badge: Top Left */}
              <div className="surface-card float-badge-a absolute left-0 top-10 z-20 hidden sm:flex items-center gap-2 rounded-xl px-3 py-1.5 text-[11px] font-bold text-[var(--text-primary)] shadow-md lg:-left-2">
                <span className="h-2 w-2 rounded-full bg-[#0284c7]" aria-hidden="true" />
                <span>Flutter &amp; Dart</span>
              </div>

              {/* Floating Badge: Right Upper */}
              <div className="surface-card float-badge-b absolute right-0 top-28 z-20 hidden sm:flex items-center gap-2 rounded-xl px-3 py-1.5 text-[11px] font-bold text-[var(--text-primary)] shadow-md lg:-right-2">
                <span className="h-2 w-2 rounded-full bg-[#ea4e2c]" aria-hidden="true" />
                <span>GetX · REST API</span>
              </div>

              {/* Floating Badge: Bottom Left */}
              <div className="surface-card float-badge-b absolute left-0 bottom-28 z-20 hidden sm:flex items-center gap-2 rounded-xl px-3 py-1.5 text-[11px] font-bold text-[var(--text-primary)] shadow-md lg:-left-3">
                <span className="h-2 w-2 rounded-full bg-[#059669]" aria-hidden="true" />
                <span>Firebase · SQLite</span>
              </div>

              {/* Floating Badge: Bottom Right */}
              <div className="surface-card float-badge-a absolute right-0 bottom-12 z-20 hidden sm:flex items-center gap-2 rounded-xl px-3 py-1.5 text-[11px] font-bold text-[var(--text-primary)] shadow-md lg:-right-2">
                <span className="h-2 w-2 rounded-full bg-[#7c3aed]" aria-hidden="true" />
                <span>Xcode · iOS Sim</span>
              </div>

              {/* Realistic Tall Smartphone Hardware Frame (9:19) */}
              <div className="relative mx-auto flex aspect-[9/19] w-full max-w-[266px] flex-col justify-between overflow-hidden rounded-[42px] border-[7px] border-[#1b1e2e] bg-[#0b0e17] p-3 text-white shadow-[0_28px_60px_-15px_rgba(18,20,38,0.42)]">
                {/* Status Bar & Dynamic Island */}
                <div className="flex items-center justify-between px-1.5 pb-2 pt-0.5 text-[10px] font-semibold text-white">
                  <span>9:41</span>
                  <div className="h-4 w-20 rounded-full bg-black" aria-hidden="true" />
                  <div className="flex items-center gap-1" aria-hidden="true">
                    <Wifi className="h-2.5 w-2.5" />
                    <BatteryCharging className="h-3 w-3" />
                  </div>
                </div>

                {/* Inner Screen App Bar */}
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <div>
                    <div className="text-[9px] font-mono-label uppercase tracking-wider text-slate-400">
                      {current.tag}
                    </div>
                    <div className="text-xs font-extrabold text-white">{current.name}</div>
                  </div>
                  <span
                    className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white transition-colors duration-300"
                    style={{ backgroundColor: current.accent }}
                  >
                    {activePreview === 0 && <MapPin className="h-3.5 w-3.5" aria-hidden="true" />}
                    {activePreview === 1 && <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
                    {activePreview === 2 && <CloudSun className="h-3.5 w-3.5" aria-hidden="true" />}
                    {activePreview === 3 && <PieChart className="h-3.5 w-3.5" aria-hidden="true" />}
                  </span>
                </div>

                {/* Animated Realistic Screen Body */}
                <div className="mt-2.5 flex min-h-0 flex-1 flex-col text-left">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24, ease: EASE_OUT }}
                      className="flex flex-1 flex-col justify-between space-y-2"
                    >
                      {activePreview === 0 && (
                        <>
                          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-2.5 py-1.5 text-[10px] text-slate-400">
                            <span className="flex items-center gap-1.5">
                              <Search className="h-3 w-3" aria-hidden="true" />
                              Search VIN or Asset...
                            </span>
                            <QrCode className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
                          </div>

                          {/* Map Route Widget */}
                          <div className="relative h-24 overflow-hidden rounded-2xl border border-white/10 bg-[#141926] p-2">
                            <svg viewBox="0 0 200 90" className="absolute inset-0 h-full w-full" aria-hidden="true">
                              <path
                                d="M 20 70 Q 75 20, 120 48 T 178 24"
                                fill="none"
                                stroke="#fb923c"
                                strokeWidth="2.5"
                                strokeDasharray="4 3"
                              />
                              <circle cx="178" cy="24" r="6" fill="rgba(234,78,44,0.35)" />
                              <circle cx="178" cy="24" r="3" fill="#ea4e2c" />
                            </svg>
                            <div className="relative z-10 flex justify-between text-[9px]">
                              <span className="rounded bg-black/60 px-1.5 py-0.5 font-mono-label">
                                21.52°N · 70.45°E
                              </span>
                              <span className="inline-flex items-center gap-0.5 rounded bg-emerald-500/20 px-1.5 py-0.5 text-emerald-300 font-bold">
                                <Navigation className="h-2.5 w-2.5" aria-hidden="true" /> 42 km/h
                              </span>
                            </div>
                          </div>

                          <div className="rounded-2xl bg-gradient-to-br from-[#ea4e2c] to-[#f97316] p-3">
                            <div className="text-[9px] font-semibold uppercase tracking-wider text-white/85">
                              Asset #PLN-4829
                            </div>
                            <div className="mt-0.5 text-sm font-extrabold text-white">
                              Active Transit · Verified
                            </div>
                            <div className="mt-1 flex justify-between text-[10px] text-white/90">
                              <span>VIN: 1HGCR2F8</span>
                              <span>EN / FR</span>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                            <div className="rounded-xl bg-white/6 p-2">
                              <div className="text-[9px] text-slate-400">PDF Report</div>
                              <div className="font-bold">Export Ready</div>
                            </div>
                            <div className="rounded-xl bg-white/6 p-2">
                              <div className="text-[9px] text-slate-400">State</div>
                              <div className="font-bold text-orange-300">GetX</div>
                            </div>
                          </div>
                        </>
                      )}

                      {activePreview === 1 && (
                        <>
                          <div className="space-y-2">
                            <div className="ml-auto max-w-[85%] rounded-2xl bg-violet-600 px-3 py-2 text-[10px] text-white">
                              How does SQLite sync work offline?
                            </div>
                            <div className="max-w-[90%] rounded-2xl border border-violet-500/35 bg-violet-500/15 p-2.5 text-[10px] leading-relaxed text-violet-100">
                              Gemini API streams answers in real time while SQLite caches every chat thread locally for instant offline access.
                            </div>
                            <div className="ml-auto max-w-[75%] rounded-2xl bg-violet-600 px-3 py-2 text-[10px] text-white">
                              What handles routing?
                            </div>
                            <div className="max-w-[88%] rounded-2xl border border-white/10 bg-white/6 p-2.5 text-[10px] text-slate-200">
                              GoRouter manages declarative deep links and dark/light theme navigation.
                            </div>
                          </div>
                          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/6 px-3 py-2 text-[10px] text-slate-400">
                            <span>Ask Gemini...</span>
                            <Send className="h-3 w-3 text-violet-400" aria-hidden="true" />
                          </div>
                        </>
                      )}

                      {activePreview === 2 && (
                        <>
                          <div className="rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 p-3.5 text-center">
                            <div className="text-[9px] uppercase tracking-wider text-sky-100">
                              Ahmedabad, IN
                            </div>
                            <div className="mt-1 text-4xl font-extrabold text-white">31°</div>
                            <div className="text-[11px] text-sky-100">Clear Skies · H:34° L:23°</div>
                          </div>
                          <div className="grid grid-cols-4 gap-1 text-center text-[9px]">
                            {[
                              ['Now', '31°'],
                              ['2PM', '33°'],
                              ['5PM', '30°'],
                              ['8PM', '26°'],
                            ].map(([hr, tmp]) => (
                              <div key={hr} className="rounded-lg bg-white/8 py-1.5">
                                <div className="text-slate-400">{hr}</div>
                                <div className="font-bold">{tmp}</div>
                              </div>
                            ))}
                          </div>
                          <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                            <div className="rounded-xl bg-white/6 p-2.5">
                              <div className="text-[9px] text-slate-400">Humidity</div>
                              <div className="font-bold">48%</div>
                            </div>
                            <div className="rounded-xl bg-white/6 p-2.5">
                              <div className="text-[9px] text-slate-400">UV Index</div>
                              <div className="font-bold text-amber-300">7 High</div>
                            </div>
                          </div>
                        </>
                      )}

                      {activePreview === 3 && (
                        <>
                          <div className="rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 p-3.5">
                            <div className="text-[9px] uppercase tracking-wider text-emerald-100">
                              Monthly Spending
                            </div>
                            <div className="mt-1 text-2xl font-extrabold text-white">₹18,450</div>
                            <div className="mt-2 flex h-2 w-full overflow-hidden rounded-full bg-black/25">
                              <div className="w-[38%] bg-white" />
                              <div className="w-[30%] bg-amber-300" />
                              <div className="w-[32%] bg-sky-300" />
                            </div>
                          </div>
                          <div className="space-y-1.5 text-[10px]">
                            {[
                              ['Lunch Café', '-₹450'],
                              ['Metro Card', '-₹200'],
                              ['Electricity Bill', '-₹2,300'],
                              ['Internet Plan', '-₹799'],
                            ].map(([title, amt]) => (
                              <div
                                key={title}
                                className="flex justify-between rounded-xl bg-white/6 px-3 py-2"
                              >
                                <span className="text-slate-200">{title}</span>
                                <span className="font-mono-label font-bold text-rose-300">{amt}</span>
                              </div>
                            ))}
                          </div>
                        </>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Bottom Home Indicator */}
                <div className="mx-auto mt-3 h-1 w-24 shrink-0 rounded-full bg-white/25" />
              </div>
            </div>

            {/* Interactive Preview Switcher Dots & Label */}
            <div className="mt-4 flex flex-col items-center gap-2">
              <div className="flex items-center gap-2" role="group" aria-label="Switch hero app preview">
                {PREVIEW_SCREENS.map((screen, idx) => (
                  <button
                    key={screen.id}
                    type="button"
                    onClick={() => setActivePreview(idx)}
                    aria-label={`Preview ${screen.name}`}
                    aria-pressed={activePreview === idx}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      activePreview === idx
                        ? 'w-7 bg-[var(--accent-coral)]'
                        : 'w-2.5 bg-[var(--border-strong)] hover:bg-[var(--text-muted)]'
                    }`}
                  />
                ))}
              </div>
              <p className="text-[11px] font-medium text-[var(--text-muted)]">
                Interactive preview: <strong className="text-[var(--text-primary)]">{current.name}</strong>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
