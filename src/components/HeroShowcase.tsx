import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  FileText,
  Download,
  Smartphone,
  Sparkles,
  CloudSun,
  PieChart,
  Wifi,
  BatteryCharging,
  Send,
  Heart,
  MessageCircle,
  Droplets,
  Wind,
} from 'lucide-react';
import {
  PERSONAL_INFO,
  RESUME_DOWNLOAD_NAME,
  RESUME_PDF_PATH,
} from '../data/portfolio-data';
import { scrollToTarget } from '../hooks/useSmoothScroll';

interface HeroShowcaseProps {
  onOpenResume: () => void;
}

const ROLES = ['Flutter Developer', 'Android Developer', 'MCA Student'] as const;
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#@';

const PREVIEW_SCREENS = [
  {
    id: 'ai-chat',
    name: 'AI Chat App',
    tag: 'Gemini + SQLite',
    accent: '#7c3aed',
  },
  {
    id: 'weather',
    name: 'Weather App',
    tag: '7-Day Forecast',
    accent: '#0284c7',
  },
  {
    id: 'mini-social',
    name: 'Mini Social Media App',
    tag: 'Firebase Feed',
    accent: '#db2777',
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
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const phoneStageRef = useRef<HTMLDivElement>(null);
  const phoneTiltRef = useRef<HTMLDivElement>(null);

  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const isHeroVisibleRef = useRef(true);
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayRole, setDisplayRole] = useState<string>(ROLES[0]);
  const [activePreview, setActivePreview] = useState<number>(0);
  const [isHoveringPhone, setIsHoveringPhone] = useState(false);

  const current = PREVIEW_SCREENS[activePreview];

  // Track Hero visibility via IntersectionObserver to pause off-screen loops
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isHeroVisibleRef.current = entry.isIntersecting;
          setIsHeroVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // 2. Kinetic variable font name (Bricolage Grotesque wght 760->240, wdth 100->75 within 240px)
  useEffect(() => {
    const heading = nameRef.current;
    if (!heading) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const spans = letterRefs.current.filter((el): el is HTMLSpanElement => el !== null);
    if (spans.length === 0) return;

    const applyAxes = (span: HTMLSpanElement, intensity: number) => {
      const clamped = Math.max(0, Math.min(1, intensity));
      const wght = Math.round(760 - clamped * (760 - 240));
      const wdth = Math.round(100 - clamped * (100 - 75));
      span.style.fontVariationSettings = `"wght" ${wght}, "wdth" ${wdth}`;
    };

    if (prefersReduced) {
      spans.forEach((s) => applyAxes(s, 0));
      return;
    }

    if (isFinePointer) {
      let pointerX = -9999;
      let pointerY = -9999;
      let inside = false;
      let dirty = false;
      let rafId = 0;

      const currentValues = new Float32Array(spans.length);

      const update = () => {
        rafId = 0;
        if (!dirty && !inside) return;

        let anyMoving = false;
        const rects = spans.map((s) => s.getBoundingClientRect());

        for (let i = 0; i < spans.length; i++) {
          let target = 0;
          if (inside) {
            const r = rects[i];
            const cx = r.left + r.width * 0.5;
            const cy = r.top + r.height * 0.5;
            const dist = Math.hypot(pointerX - cx, pointerY - cy);
            if (dist < 240) {
              const t = 1 - dist / 240;
              target = t * t * (3 - 2 * t);
            }
          }

          const diff = target - currentValues[i];
          if (Math.abs(diff) > 0.004) {
            currentValues[i] += diff * 0.24;
            anyMoving = true;
          } else {
            currentValues[i] = target;
          }
          applyAxes(spans[i], currentValues[i]);
        }

        dirty = anyMoving;
        if (anyMoving) {
          rafId = requestAnimationFrame(update);
        }
      };

      const schedule = () => {
        dirty = true;
        if (!rafId) rafId = requestAnimationFrame(update);
      };

      const onPointerMove = (e: PointerEvent) => {
        if (!isHeroVisibleRef.current) return;
        pointerX = e.clientX;
        pointerY = e.clientY;
        inside = true;
        schedule();
      };

      const onPointerLeave = () => {
        inside = false;
        schedule();
      };

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.addEventListener('mouseleave', onPointerLeave);

      return () => {
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener('pointermove', onPointerMove);
        document.removeEventListener('mouseleave', onPointerLeave);
      };
    }

    // Touch / coarse pointer: run one wave across letters after load and on tap
    let waveRaf = 0;
    const runTouchWave = () => {
      if (waveRaf) cancelAnimationFrame(waveRaf);
      const start = performance.now();
      const duration = 900;

      const step = (now: number) => {
        const progress = (now - start) / duration;
        if (progress >= 1.35) {
          spans.forEach((s) => applyAxes(s, 0));
          waveRaf = 0;
          return;
        }
        for (let i = 0; i < spans.length; i++) {
          const center = (i / Math.max(1, spans.length - 1)) * 0.7;
          const delta = Math.abs(progress - center);
          const intensity = delta < 0.35 ? Math.cos((delta / 0.35) * (Math.PI / 2)) : 0;
          applyAxes(spans[i], intensity);
        }
        waveRaf = requestAnimationFrame(step);
      };
      waveRaf = requestAnimationFrame(step);
    };

    const loadTimer = window.setTimeout(runTouchWave, 1050);
    heading.addEventListener('click', runTouchWave);

    return () => {
      window.clearTimeout(loadTimer);
      if (waveRaf) cancelAnimationFrame(waveRaf);
      heading.removeEventListener('click', runTouchWave);
    };
  }, []);

  // 3. Role text random-character scramble every 3s (paused when off-screen)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayRole(ROLES[roleIndex]);
      return;
    }
    if (!isHeroVisible) return;

    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3000);

    return () => window.clearInterval(interval);
  }, [isHeroVisible, roleIndex]);

  useEffect(() => {
    const target = ROLES[roleIndex];
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayRole(target);
      return;
    }

    let rafId = 0;
    const start = performance.now();
    const duration = 520;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const revealedCount = Math.floor(progress * target.length);
      let next = '';

      for (let i = 0; i < target.length; i++) {
        if (target[i] === ' ') {
          next += ' ';
        } else if (i < revealedCount) {
          next += target[i];
        } else {
          next += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        }
      }

      setDisplayRole(next);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplayRole(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [roleIndex]);

  // 4. Interactive dot background canvas (30px desktop / 24px mobile, 170px radius, dirty-redraw only)
  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = heroRef.current;
    if (!canvas || !hero) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let gap = 30;
    let mouseX = -9999;
    let mouseY = -9999;
    let smoothX = -9999;
    let smoothY = -9999;
    let pointerActive = false;
    let rafId = 0;
    let dirty = true;

    const readColors = () => {
      const isDark = document.documentElement.dataset.theme === 'dark';
      return {
        base: isDark ? 'rgba(243, 245, 252, 0.14)' : 'rgba(19, 21, 40, 0.11)',
        accentRgb: isDark ? [240, 90, 56] : [234, 78, 44],
      };
    };

    const resize = () => {
      const rect = hero.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      gap = window.innerWidth < 640 ? 24 : 30;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      dirty = true;
      draw();
    };

    const draw = () => {
      rafId = 0;
      if (!dirty) return;

      const { base, accentRgb } = readColors();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      let keepAnimating = false;
      if (!prefersReduced && isFinePointer) {
        if (pointerActive) {
          const dx = mouseX - smoothX;
          const dy = mouseY - smoothY;
          if (Math.abs(dx) > 0.35 || Math.abs(dy) > 0.35) {
            smoothX += dx * 0.2;
            smoothY += dy * 0.2;
            keepAnimating = true;
          } else {
            smoothX = mouseX;
            smoothY = mouseY;
          }
        } else if (smoothX > -9000) {
          smoothX = -9999;
          smoothY = -9999;
        }
      }

      const radiusLimit = 170;
      const offsetX = (width % gap) * 0.5;
      const offsetY = (height % gap) * 0.5;

      for (let y = offsetY; y < height; y += gap) {
        for (let x = offsetX; x < width; x += gap) {
          let drawX = x;
          let drawY = y;
          let r = 1.25;
          let fill = base;

          if (!prefersReduced && isFinePointer && pointerActive) {
            const dx = x - smoothX;
            const dy = y - smoothY;
            const dist = Math.hypot(dx, dy);

            if (dist < radiusLimit && dist > 0.01) {
              const force = 1 - dist / radiusLimit;
              const eased = force * force;
              drawX += (dx / dist) * eased * 11;
              drawY += (dy / dist) * eased * 11;
              r = 1.25 + eased * 2.1;
              const alpha = (0.2 + eased * 0.72).toFixed(2);
              fill = `rgba(${accentRgb[0]}, ${accentRgb[1]}, ${accentRgb[2]}, ${alpha})`;
            }
          }

          ctx.fillStyle = fill;
          ctx.beginPath();
          ctx.arc(drawX, drawY, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      dirty = keepAnimating;
      if (keepAnimating && isHeroVisibleRef.current) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const scheduleDraw = () => {
      dirty = true;
      if (!rafId && isHeroVisibleRef.current) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (prefersReduced || !isFinePointer || !isHeroVisibleRef.current) return;
      const rect = hero.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
      if (!pointerActive) {
        smoothX = mouseX;
        smoothY = mouseY;
        pointerActive = true;
      }
      scheduleDraw();
    };

    const onPointerLeave = () => {
      pointerActive = false;
      scheduleDraw();
    };

    const observer = new MutationObserver(() => scheduleDraw());
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    resize();
    window.addEventListener('resize', resize, { passive: true });
    if (isFinePointer && !prefersReduced) {
      hero.addEventListener('pointermove', onPointerMove, { passive: true });
      hero.addEventListener('pointerleave', onPointerLeave);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      hero.removeEventListener('pointermove', onPointerMove);
      hero.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  // 5a. CSS 3D Phone tilt toward cursor (rotateY ±14deg, rotateX ±9deg, 0.9s transition)
  useEffect(() => {
    const stage = phoneStageRef.current;
    const tiltEl = phoneTiltRef.current;
    if (!stage || !tiltEl) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (prefersReduced || !isFinePointer) return;

    let rafId = 0;
    let targetRx = 0;
    let targetRy = 0;

    const applyTilt = () => {
      rafId = 0;
      tiltEl.style.transform = `rotateX(${targetRx.toFixed(2)}deg) rotateY(${targetRy.toFixed(2)}deg)`;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isHeroVisibleRef.current) return;
      const rect = stage.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      targetRy = Math.max(-14, Math.min(14, nx * 14));
      targetRx = Math.max(-9, Math.min(9, -ny * 9));
      if (!rafId) rafId = requestAnimationFrame(applyTilt);
    };

    const onPointerLeave = () => {
      targetRx = 0;
      targetRy = 0;
      if (!rafId) rafId = requestAnimationFrame(applyTilt);
    };

    stage.addEventListener('pointermove', onPointerMove, { passive: true });
    stage.addEventListener('pointerleave', onPointerLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  // 5b. Auto-change screens every 4.2s (pause on hover or when off-screen)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || isHoveringPhone || !isHeroVisible) return;

    const timer = window.setInterval(() => {
      setActivePreview((prev) => (prev + 1) % PREVIEW_SCREENS.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [isHoveringPhone, isHeroVisible, activePreview]);

  // Split "Gautam" and "Vaja" into letters with 40ms stagger
  const firstNameLetters = Array.from('Gautam');
  const lastNameLetters = Array.from('Vaja');
  let letterIdx = 0;

  return (
    <section
      id="top"
      ref={heroRef}
      data-hero-offscreen={isHeroVisible ? 'false' : 'true'}
      className="hero-pastel-wash relative overflow-hidden pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      {/* 4. Interactive Dot Grid Background Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Intro & CTAs */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            {/* Availability & Avatar Pill */}
            <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-1.5 pl-1.5 pr-3.5 shadow-sm sm:pr-4">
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
            </div>

            {/* 1 & 2. Entrance + Kinetic Variable-Font Hero Name */}
            <h1
              ref={nameRef}
              aria-label="Gautam Vaja"
              className="font-kinetic hero-display-title font-extrabold tracking-tight text-[var(--text-primary)] select-none"
            >
              <span className="block overflow-hidden pb-1">
                {firstNameLetters.map((char, idx) => {
                  const refSlot = letterIdx++;
                  return (
                    <span
                      key={`f-${idx}`}
                      className="hero-letter-rise"
                      style={{ '--letter-delay': `${refSlot * 40}ms` } as React.CSSProperties}
                    >
                      <span
                        ref={(el) => {
                          letterRefs.current[refSlot] = el;
                        }}
                        className="hero-kinetic-glyph"
                      >
                        {char}
                      </span>
                    </span>
                  );
                })}
              </span>

              <span className="block overflow-hidden pb-1">
                {lastNameLetters.map((char, idx) => {
                  const refSlot = letterIdx++;
                  return (
                    <span
                      key={`l-${idx}`}
                      className="hero-letter-rise"
                      style={{ '--letter-delay': `${refSlot * 40}ms` } as React.CSSProperties}
                    >
                      <span
                        ref={(el) => {
                          letterRefs.current[refSlot] = el;
                        }}
                        className="hero-kinetic-glyph hero-outline-name"
                      >
                        {char}
                      </span>
                    </span>
                  );
                })}
              </span>
            </h1>

            {/* 3. Scramble Role Text with Screen Reader Plain Text & Blinking Caret */}
            <div className="flex flex-wrap items-center gap-2 text-sm font-bold text-[var(--text-primary)] sm:text-base">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-coral-soft)] px-3 py-1.5 text-xs font-mono-label font-bold text-[var(--accent-coral-text)] sm:text-sm">
                <Smartphone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span aria-hidden="true">
                  {displayRole}
                  <span className="role-caret" />
                </span>
                <span className="visually-hidden" aria-live="polite">
                  {ROLES[roleIndex]}
                </span>
              </span>
              <span className="text-[var(--text-muted)]" aria-hidden="true">·</span>
              <span>Cross-Platform Mobile Engineer</span>
            </div>

            {/* Crisp Value Proposition */}
            <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              I design and build responsive, cross-platform mobile applications from concept to deployment — combining clean Flutter UI, GetX state management, REST APIs, Firebase, SQLite offline persistence, and Gemini AI.
            </p>

            {/* Primary & Secondary Action Pills */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget('#projects', { offset: -72 });
                }}
                className="magnetic-btn pill-btn-primary inline-flex items-center gap-2 rounded-full bg-[var(--accent-coral)] px-5 py-2.5 text-sm font-bold text-white shadow-md hover:-translate-y-0.5 active:scale-95 no-underline sm:px-6 sm:py-3"
              >
                <span>Explore Apps</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="magnetic-btn inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-bold text-[var(--text-primary)] shadow-sm transition-colors hover:border-[var(--text-primary)] active:scale-95 cursor-pointer sm:px-6 sm:py-3"
              >
                <FileText className="h-4 w-4 text-[var(--accent-coral-text)]" aria-hidden="true" />
                <span>View Resume</span>
              </button>

              <a
                href={RESUME_PDF_PATH}
                download={RESUME_DOWNLOAD_NAME}
                className="magnetic-btn inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-bold text-[var(--text-primary)] shadow-sm transition-colors hover:border-[var(--border-strong)] active:scale-95 no-underline sm:px-5 sm:py-3"
              >
                <Download className="h-4 w-4 text-[var(--accent-coral-text)]" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>

            {/* Compact Tech Chips on Mobile (< sm) */}
            <div className="grid grid-cols-2 gap-2 pt-1 sm:hidden">
              {FLOATING_CHIPS.map((chip) => (
                <div
                  key={chip.label}
                  className="surface-card flex items-center gap-2 rounded-xl px-3 py-2 text-[11px] font-bold text-[var(--text-primary)]"
                >
                  <span className={`h-2 w-2 shrink-0 rounded-full ${chip.dot}`} aria-hidden="true" />
                  <span className="truncate">{chip.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 5. Right Column: CSS 3D Phone Mockup + Auto-Cycling Screens */}
          <div
            ref={phoneStageRef}
            className="phone-3d-stage lg:col-span-5 flex flex-col items-center py-2"
            onMouseEnter={() => setIsHoveringPhone(true)}
            onMouseLeave={() => setIsHoveringPhone(false)}
          >
            <div className="relative mx-auto w-full max-w-[310px] sm:max-w-[372px] lg:max-w-[356px]">
              {/* Floating Corner Badges */}
              <div className="surface-card float-badge-a pointer-events-none absolute left-0 top-10 z-20 hidden w-max whitespace-nowrap items-center gap-2 rounded-xl px-3 py-1.5 text-[11px] font-bold text-[var(--text-primary)] shadow-md sm:flex lg:-left-2">
                <span className="h-2 w-2 rounded-full bg-[#0284c7]" aria-hidden="true" />
                <span>Flutter &amp; Dart</span>
              </div>

              <div className="surface-card float-badge-b pointer-events-none absolute right-0 top-28 z-20 hidden w-max whitespace-nowrap items-center gap-2 rounded-xl px-3 py-1.5 text-[11px] font-bold text-[var(--text-primary)] shadow-md sm:flex lg:-right-2">
                <span className="h-2 w-2 rounded-full bg-[#ea4e2c]" aria-hidden="true" />
                <span>GetX · REST API</span>
              </div>

              <div className="surface-card float-badge-b pointer-events-none absolute bottom-24 left-0 z-20 hidden w-max whitespace-nowrap items-center gap-2 rounded-xl px-3 py-1.5 text-[11px] font-bold text-[var(--text-primary)] shadow-md sm:flex lg:-left-3">
                <span className="h-2 w-2 rounded-full bg-[#059669]" aria-hidden="true" />
                <span>Firebase · SQLite</span>
              </div>

              <div className="surface-card float-badge-a pointer-events-none absolute bottom-10 right-0 z-20 hidden w-max whitespace-nowrap items-center gap-2 rounded-xl px-3 py-1.5 text-[11px] font-bold text-[var(--text-primary)] shadow-md sm:flex lg:-right-2">
                <span className="h-2 w-2 rounded-full bg-[#7c3aed]" aria-hidden="true" />
                <span>Xcode · iOS Sim</span>
              </div>

              {/* 3D Tilting Compact Smartphone Frame */}
              <div
                ref={phoneTiltRef}
                className="phone-3d-tilt relative mx-auto flex aspect-[9/17.6] w-full max-w-[232px] flex-col justify-between overflow-hidden rounded-[34px] border-[6px] border-[#1b1e2e] bg-[#0b0e17] p-2.5 text-white shadow-[0_24px_52px_-14px_rgba(18,20,38,0.38)]"
              >
                {/* Status Bar & Dynamic Island */}
                <div className="flex items-center justify-between px-1.5 pb-1.5 pt-0.5 text-[9px] font-semibold text-white">
                  <span>9:41</span>
                  <div className="h-3.5 w-16 rounded-full bg-black" aria-hidden="true" />
                  <div className="flex items-center gap-1" aria-hidden="true">
                    <Wifi className="h-2.5 w-2.5" />
                    <BatteryCharging className="h-2.5 w-2.5" />
                  </div>
                </div>

                {/* App Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
                  <div className="min-w-0">
                    <div className="text-[8px] font-mono-label uppercase tracking-wider text-slate-400">
                      {current.tag}
                    </div>
                    <div className="truncate text-[11px] font-extrabold text-white">
                      {current.name}
                    </div>
                  </div>
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white transition-colors duration-300"
                    style={{ backgroundColor: current.accent }}
                  >
                    {activePreview === 0 && <Sparkles className="h-3 w-3" aria-hidden="true" />}
                    {activePreview === 1 && <CloudSun className="h-3 w-3" aria-hidden="true" />}
                    {activePreview === 2 && <Heart className="h-3 w-3" aria-hidden="true" />}
                    {activePreview === 3 && <PieChart className="h-3 w-3" aria-hidden="true" />}
                  </span>
                </div>

                {/* Screen Body with CSS Fade & Slide */}
                <div
                  key={current.id}
                  className="phone-screen-enter mt-2 flex min-h-0 flex-1 flex-col justify-between space-y-1.5 text-left"
                >
                  {activePreview === 0 && (
                    <>
                      <div className="space-y-1.5">
                        <div className="ml-auto max-w-[85%] rounded-xl bg-violet-600 px-2.5 py-1.5 text-[9px] text-white">
                          How does SQLite sync work offline?
                        </div>
                        <div className="max-w-[92%] rounded-xl border border-violet-500/35 bg-violet-500/15 p-2 text-[9px] leading-snug text-violet-100">
                          Gemini API streams answers in real time while SQLite caches every chat thread locally.
                        </div>
                        <div className="ml-auto max-w-[78%] rounded-xl bg-violet-600 px-2.5 py-1.5 text-[9px] text-white">
                          What handles navigation?
                        </div>
                        <div className="max-w-[90%] rounded-xl border border-white/10 bg-white/6 p-2 text-[9px] text-slate-200">
                          GoRouter manages declarative routes and dark/light theme transitions.
                        </div>
                      </div>
                      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/6 px-2.5 py-1.5 text-[9px] text-slate-400">
                        <span>Ask Gemini...</span>
                        <Send className="h-2.5 w-2.5 text-violet-400" aria-hidden="true" />
                      </div>
                    </>
                  )}

                  {activePreview === 1 && (
                    <>
                      <div className="rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 p-2.5 text-center">
                        <div className="text-[8px] uppercase tracking-wider text-sky-100">
                          Ahmedabad, IN
                        </div>
                        <div className="mt-0.5 text-3xl font-extrabold text-white">31°</div>
                        <div className="text-[10px] text-sky-100">Clear Skies · H:34° L:23°</div>
                      </div>
                      <div className="grid grid-cols-4 gap-1 text-center text-[8px]">
                        {[
                          ['Now', '31°'],
                          ['2PM', '33°'],
                          ['5PM', '30°'],
                          ['8PM', '26°'],
                        ].map(([hr, tmp], i) => (
                          <div
                            key={hr}
                            className={`rounded-lg py-1 ${
                              i === 0 ? 'bg-sky-500/25 border border-sky-400/35' : 'bg-white/8'
                            }`}
                          >
                            <div className="text-slate-400">{hr}</div>
                            <div className="font-bold">{tmp}</div>
                          </div>
                        ))}
                      </div>
                      <div className="grid grid-cols-2 gap-1 text-[9px]">
                        <div className="rounded-lg bg-white/6 p-2">
                          <div className="flex items-center gap-1 text-[8px] text-slate-400">
                            <Droplets className="h-2.5 w-2.5 text-sky-400" aria-hidden="true" /> Humidity
                          </div>
                          <div className="mt-0.5 font-bold">48%</div>
                        </div>
                        <div className="rounded-lg bg-white/6 p-2">
                          <div className="flex items-center gap-1 text-[8px] text-slate-400">
                            <Wind className="h-2.5 w-2.5 text-sky-400" aria-hidden="true" /> Wind
                          </div>
                          <div className="mt-0.5 font-bold">12 km/h</div>
                        </div>
                        <div className="rounded-lg bg-white/6 p-2">
                          <div className="text-[8px] text-slate-400">UV Index</div>
                          <div className="mt-0.5 font-bold text-amber-300">7 High</div>
                        </div>
                        <div className="rounded-lg bg-white/6 p-2">
                          <div className="text-[8px] text-slate-400">Air Quality</div>
                          <div className="mt-0.5 font-bold text-emerald-300">92 Good</div>
                        </div>
                      </div>
                    </>
                  )}

                  {activePreview === 2 && (
                    <>
                      <div className="flex items-center gap-1.5 overflow-hidden">
                        {['GV', 'RY', 'DV', 'SM'].map((init, i) => (
                          <span
                            key={init}
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-[8px] font-bold ${
                              i === 0
                                ? 'border-pink-400 bg-pink-500/25 text-pink-200'
                                : 'border-white/20 bg-white/10 text-slate-200'
                            }`}
                          >
                            {init}
                          </span>
                        ))}
                      </div>
                      <div className="rounded-xl border border-pink-500/25 bg-white/6 p-2 space-y-1.5">
                        <div className="flex items-center justify-between text-[9px]">
                          <span className="font-bold">@gautam_vaja</span>
                          <span className="text-[8px] text-slate-400">2m ago</span>
                        </div>
                        <div className="rounded-lg bg-gradient-to-br from-pink-500 to-purple-600 p-2 text-[9px] leading-snug text-white">
                          Real-time Firestore feeds, likes &amp; Cloud Storage image uploads!
                        </div>
                        <div className="flex items-center justify-between text-[9px] text-slate-300">
                          <span className="inline-flex items-center gap-1 text-pink-400">
                            <Heart className="h-2.5 w-2.5 fill-current" aria-hidden="true" /> 128
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MessageCircle className="h-2.5 w-2.5" aria-hidden="true" /> 23
                          </span>
                        </div>
                      </div>
                      <div className="rounded-lg bg-white/6 px-2.5 py-1.5 text-[9px] text-slate-300">
                        <strong className="text-white">@riya_dev:</strong> Smooth Firestore sync!
                      </div>
                    </>
                  )}

                  {activePreview === 3 && (
                    <>
                      <div className="rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 p-2.5">
                        <div className="text-[8px] uppercase tracking-wider text-emerald-100">
                          Monthly Spending
                        </div>
                        <div className="mt-0.5 text-xl font-extrabold text-white">₹18,450</div>
                        <div className="mt-1.5 flex h-1.5 w-full overflow-hidden rounded-full bg-black/25">
                          <div className="w-[38%] bg-white" />
                          <div className="w-[30%] bg-amber-300" />
                          <div className="w-[32%] bg-sky-300" />
                        </div>
                      </div>
                      <div className="space-y-1 text-[9px]">
                        {[
                          ['Lunch Café', '-₹450'],
                          ['Metro Card', '-₹200'],
                          ['Electricity Bill', '-₹2,300'],
                          ['Internet Plan', '-₹799'],
                        ].map(([title, amt]) => (
                          <div
                            key={title}
                            className="flex justify-between rounded-lg bg-white/6 px-2.5 py-1.5"
                          >
                            <span className="text-slate-200">{title}</span>
                            <span className="font-mono-label font-bold text-rose-300">{amt}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                {/* Home Indicator */}
                <div className="mx-auto mt-1.5 h-1 w-20 shrink-0 rounded-full bg-white/25" />
              </div>
            </div>

            {/* Interactive Filling Progress Dots */}
            <div className="mt-4 flex flex-col items-center gap-2">
              <div className="flex items-center gap-2" role="group" aria-label="Switch hero app preview">
                {PREVIEW_SCREENS.map((screen, idx) => {
                  const isActive = activePreview === idx;
                  return (
                    <button
                      key={screen.id}
                      type="button"
                      onClick={() => setActivePreview(idx)}
                      aria-label={`Preview ${screen.name}`}
                      aria-pressed={isActive}
                      className={`relative h-2.5 overflow-hidden rounded-full transition-all cursor-pointer ${
                        isActive
                          ? 'w-10 bg-[var(--border-strong)]'
                          : 'w-2.5 bg-[var(--border-strong)] hover:bg-[var(--text-muted)]'
                      }`}
                    >
                      {isActive && (
                        <span
                          key={`${screen.id}-${activePreview}`}
                          data-active="true"
                          data-paused={isHoveringPhone || !isHeroVisible ? 'true' : 'false'}
                          className="progress-dot-fill absolute inset-0 rounded-full bg-[var(--accent-coral)]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] font-medium text-[var(--text-muted)]">
                Interactive preview: <strong className="text-[var(--text-primary)]">{current.name}</strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
