import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

const ROW_ONE = [
  'Flutter',
  'Dart',
  'GetX',
  'Firebase',
  'SQLite',
  'REST APIs',
  'Dio',
  'GoRouter',
  'Material UI',
  'Cupertino',
  'Gemini AI',
];

const ROW_TWO = [
  'Java',
  'Python',
  'C / C++',
  'Swift',
  'Xcode',
  'iOS Simulator',
  'Android Studio',
  'Git & GitHub',
  'GitLab',
  'Postman',
  'Flutter DevTools',
];

export default function TechTicker() {
  const sectionRef = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [offscreen, setOffscreen] = useState(false);

  // Pause looping marquee when off screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setOffscreen(!entry.isIntersecting);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Technology stack overview"
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)] py-5"
    >
      <div
        className="ticker-container relative overflow-hidden"
        data-paused={paused ? 'true' : 'false'}
        data-offscreen={offscreen ? 'true' : 'false'}
        style={{
          maskImage:
            'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
        }}
      >
        {/* Row 1: Leftward */}
        <div className="ticker-track-left" aria-hidden="true">
          {[...ROW_ONE, ...ROW_ONE].map((item, idx) => (
            <span
              key={`r1-${idx}`}
              className="inline-flex items-center gap-4 px-3 text-base font-extrabold tracking-tight text-[var(--text-primary)] sm:text-xl"
            >
              <span>{item}</span>
              <span className="text-xs text-[var(--accent-coral-text)]">✦</span>
            </span>
          ))}
        </div>

        {/* Row 2: Rightward */}
        <div className="ticker-track-right mt-2" aria-hidden="true">
          {[...ROW_TWO, ...ROW_TWO].map((item, idx) => (
            <span
              key={`r2-${idx}`}
              className="inline-flex items-center gap-4 px-3 text-sm font-semibold text-[var(--text-muted)] sm:text-base"
            >
              <span>{item}</span>
              <span className="text-[10px] text-[var(--border-strong)]">•</span>
            </span>
          ))}
        </div>
      </div>

      {/* Accessible Pause/Play control */}
      <div className="mx-auto mt-3 flex max-w-6xl items-center justify-between px-4 sm:px-6">
        <p className="visually-hidden">
          Technologies used: {ROW_ONE.join(', ')}, {ROW_TWO.join(', ')}.
        </p>
        <span className="text-[11px] font-mono-label text-[var(--text-muted)]">
          MOBILE · BACKEND · TOOLING
        </span>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-1 text-[11px] font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer"
        >
          {paused ? (
            <>
              <Play className="h-3 w-3" aria-hidden="true" />
              <span>Play ticker</span>
            </>
          ) : (
            <>
              <Pause className="h-3 w-3" aria-hidden="true" />
              <span>Pause ticker</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
