import React from 'react';
import { Award, Rocket, Sparkles, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';
import { HIGHLIGHTS_DATA } from '../data/portfolio-data';
import { ScrollReveal, StaggerGrid, StaggerCard } from './ui/MotionPrimitives';

const ICONS = [Award, Rocket, Sparkles, Smartphone];

export default function HighlightsGrid() {
  return (
    <section id="highlights" className="py-14 sm:py-20 border-t border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
        {/* Section Header */}
        <ScrollReveal className="max-w-2xl space-y-2">
          <p className="text-xs font-mono-label font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
            06 / Milestones &amp; Proof
          </p>
          <h2 className="section-display-title font-extrabold tracking-tight text-[var(--text-primary)]">
            Milestones &amp;{' '}
            <span className="font-serif-italic text-[var(--accent-coral-text)]">
              highlights.
            </span>
          </h2>
        </ScrollReveal>

        {/* 4-Column Bento Grid */}
        <StaggerGrid className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS_DATA.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <StaggerCard key={item.title} className="flex">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className={`surface-card ${item.washClass} flex w-full flex-col space-y-3 rounded-2xl p-5`}
                >
                  <div
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: item.iconBg,
                      color: item.iconColor,
                    }}
                  >
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono-label font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      {item.eyebrow}
                    </p>
                    <h3 className="mt-1 text-sm font-extrabold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {item.subtitle}
                    </p>
                  </div>
                </motion.div>
              </StaggerCard>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
