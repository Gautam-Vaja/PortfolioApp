import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio-data';
import { scrollToTarget } from '../hooks/useSmoothScroll';

export default function PortfolioFooter() {
  return (
    <footer className="overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-page)] pt-10 pb-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
        {/* Giant Outlined Watermark matching reference */}
        <div
          className="footer-watermark text-center text-[clamp(2.1rem,10vw,8.5rem)] font-extrabold leading-none tracking-tight"
          aria-hidden="true"
        >
          {PERSONAL_INFO.name}
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5 text-xs text-[var(--text-muted)] sm:flex-row">
          <p>
            © 2026 {PERSONAL_INFO.name} · Flutter Developer · {PERSONAL_INFO.location}
          </p>

          <button
            type="button"
            onClick={() => scrollToTarget('#top', { offset: 0 })}
            className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
