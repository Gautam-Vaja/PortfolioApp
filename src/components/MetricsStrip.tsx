import React from 'react';
import { motion } from 'motion/react';
import { HERO_METRICS } from '../data/portfolio-data';
import { StaggerGrid, StaggerCard } from './ui/MotionPrimitives';

export default function MetricsStrip() {
  return (
    <section aria-label="Key career metrics" className="relative z-10 -mt-3 pb-10 sm:-mt-5 sm:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <StaggerGrid
          stagger={0.05}
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
        >
          {HERO_METRICS.map((metric, idx) => (
            <StaggerCard
              key={metric.label}
              className={idx === HERO_METRICS.length - 1 ? 'col-span-2 sm:col-span-1' : ''}
            >
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="surface-card relative h-full overflow-hidden rounded-2xl p-4 sm:p-5"
              >
                {/* Colored Top Accent Line */}
                <div
                  className="absolute inset-x-0 top-0 h-[3px]"
                  style={{ backgroundColor: metric.accentColor }}
                  aria-hidden="true"
                />
                <div className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl tabular-nums">
                  {metric.value}
                  {metric.suffix && (
                    <span style={{ color: metric.accentColor }}>{metric.suffix}</span>
                  )}
                </div>
                <p className="mt-1.5 text-xs leading-snug text-[var(--text-muted)]">
                  {metric.label}
                </p>
              </motion.div>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
