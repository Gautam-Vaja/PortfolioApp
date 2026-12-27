import React, { useEffect, useRef, useState } from 'react';
import { HERO_METRICS, HeroMetric } from '../data/portfolio-data';
import { StaggerGrid, StaggerCard } from './ui/MotionPrimitives';

function AnimatedCounter({
  metric,
  start,
}: {
  metric: HeroMetric;
  start: boolean;
}) {
  const target = parseFloat(metric.value);
  const decimals = metric.value.includes('.') ? metric.value.split('.')[1].length : 0;
  const [display, setDisplay] = useState<string>(metric.value);
  const hasRunRef = useRef(false);

  useEffect(() => {
    if (!start || hasRunRef.current || Number.isNaN(target)) return;
    hasRunRef.current = true;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(metric.value);
      return;
    }

    let rafId = 0;
    const duration = 1200;
    const t0 = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - t0) / duration);
      // Ease-out cubic: 1 - (1 - t)^3
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = target * eased;
      setDisplay(decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString());

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(metric.value);
      }
    };

    setDisplay(decimals > 0 ? (0).toFixed(decimals) : '0');
    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [start, target, decimals, metric.value]);

  return <>{display}</>;
}

export default function MetricsStrip() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Key career metrics"
      className="relative z-10 -mt-3 pb-10 sm:-mt-5 sm:pb-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <StaggerGrid
          staggerMs={60}
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
        >
          {HERO_METRICS.map((metric, idx) => (
            <StaggerCard
              key={metric.label}
              className={idx === HERO_METRICS.length - 1 ? 'col-span-2 sm:col-span-1' : ''}
            >
              <div className="surface-card spotlight-card relative h-full overflow-hidden rounded-2xl p-4 sm:p-5 transition-transform duration-300 hover:-translate-y-1">
                {/* Colored Top Accent Line */}
                <div
                  className="absolute inset-x-0 top-0 h-[3px]"
                  style={{ backgroundColor: metric.accentColor }}
                  aria-hidden="true"
                />
                <div className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl tabular-nums">
                  <AnimatedCounter metric={metric} start={inView} />
                  {metric.suffix && (
                    <span style={{ color: metric.accentColor }}>{metric.suffix}</span>
                  )}
                </div>
                <p className="mt-1.5 text-xs leading-snug text-[var(--text-muted)]">
                  {metric.label}
                </p>
              </div>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
