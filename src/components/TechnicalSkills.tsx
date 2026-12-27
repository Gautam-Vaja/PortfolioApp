import React, { useEffect, useRef, useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolio-data';
import { ScrollReveal } from './ui/MotionPrimitives';

const ALL_SKILLS = SKILL_CATEGORIES.flatMap((c) => c.skills.map((s) => s.name));
const MARQUEE_ROW_A = ALL_SKILLS.slice(0, Math.ceil(ALL_SKILLS.length / 2));
const MARQUEE_ROW_B = ALL_SKILLS.slice(Math.ceil(ALL_SKILLS.length / 2));

export default function TechnicalSkills() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState<string>('all');
  const [offscreen, setOffscreen] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<{
    categoryId: string;
    name: string;
    level: string;
    description: string;
  } | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Pause skills marquee when off-screen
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

  const tabs = [
    { id: 'all', label: 'All' },
    ...SKILL_CATEGORIES.map((cat) => ({
      id: cat.id,
      label: cat.title.replace(' Programming', '').replace(' Concepts', ''),
    })),
  ];

  const visibleCategories =
    activeTab === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeTab);

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx = idx;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = tabs.length - 1;
    else return;

    e.preventDefault();
    const nextTab = tabs[nextIdx];
    setActiveTab(nextTab.id);
    const btn = tabRefs.current[nextIdx];
    if (btn) {
      btn.focus();
      btn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="py-14 sm:py-20 lg:py-24 border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
        {/* Section Header */}
        <ScrollReveal className="max-w-2xl space-y-2">
          <p className="text-xs font-mono-label font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
            05 / Skills &amp; Stack
          </p>
          <h2 className="section-display-title font-extrabold tracking-tight text-[var(--text-primary)]">
            Technical skills, with{' '}
            <span className="font-serif-italic text-[var(--accent-coral-text)]">
              proof.
            </span>
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Filter by domain or select any skill pill to inspect proficiency and real project usage.
          </p>
        </ScrollReveal>

        {/* 12. Dual-Row Opposite-Direction Skills Marquee (pauses on hover & off-screen) */}
        <div
          className="ticker-container surface-card overflow-hidden rounded-2xl py-3.5"
          data-offscreen={offscreen ? 'true' : 'false'}
          style={{
            maskImage:
              'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
          }}
          aria-hidden="true"
        >
          <div className="ticker-track-left">
            {[...MARQUEE_ROW_A, ...MARQUEE_ROW_A].map((skill, idx) => (
              <span
                key={`sa-${idx}`}
                className="mx-1.5 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-1 text-xs font-bold text-[var(--text-primary)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-coral)]" />
                {skill}
              </span>
            ))}
          </div>

          <div className="ticker-track-right mt-2">
            {[...MARQUEE_ROW_B, ...MARQUEE_ROW_B].map((skill, idx) => (
              <span
                key={`sb-${idx}`}
                className="mx-1.5 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-1 text-xs font-semibold text-[var(--text-secondary)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Single-Row Scrollable Tablist */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="tabs-scroller flex items-center gap-2 pb-1.5"
        >
          {tabs.map((tab, idx) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`skills-tab-${tab.id}`}
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={(e) => {
                  setActiveTab(tab.id);
                  e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' });
                }}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`relative min-h-[36px] shrink-0 snap-start rounded-full border px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-surface)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Category Skill Groups */}
        <div
          role="tabpanel"
          aria-labelledby={`skills-tab-${activeTab}`}
          tabIndex={0}
          className="space-y-6"
        >
          {visibleCategories.map((category, cIdx) => {
            const activeInCategory =
              selectedSkill && selectedSkill.categoryId === category.id
                ? selectedSkill
                : null;

            return (
              <ScrollReveal key={category.id} delay={cIdx * 60} className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <h3 className="text-[11px] font-mono-label font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    {category.title}
                  </h3>
                  <span className="text-[11px] font-mono-label text-[var(--text-muted)]">
                    · {category.skills.length} skills
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => {
                    const isPicked = activeInCategory?.name === skill.name;

                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() =>
                          setSelectedSkill(
                            isPicked
                              ? null
                              : {
                                  categoryId: category.id,
                                  name: skill.name,
                                  level: skill.level,
                                  description: skill.description,
                                }
                          )
                        }
                        aria-expanded={isPicked}
                        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer ${
                          isPicked
                            ? 'border-[var(--accent-coral)] bg-[var(--accent-coral-soft)] text-[var(--accent-coral-text)] shadow-xs'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        {skill.highlight && (
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-[var(--accent-coral)]"
                            aria-hidden="true"
                          />
                        )}
                        <span>{skill.name}</span>
                        <span className="text-[10px] font-mono-label text-[var(--text-muted)]">
                          {skill.level}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {activeInCategory && (
                  <div className="surface-card rounded-2xl px-4 py-3 text-xs flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <strong className="text-[var(--text-primary)]">
                        {activeInCategory.name}
                      </strong>
                      <span className="mx-2 text-[var(--text-muted)]">—</span>
                      <span className="text-[var(--text-secondary)]">
                        {activeInCategory.description}
                      </span>
                    </div>
                    <span className="rounded-full bg-[var(--accent-coral-soft)] px-2.5 py-0.5 text-[10px] font-mono-label font-bold text-[var(--accent-coral-text)]">
                      {activeInCategory.level}
                    </span>
                  </div>
                )}
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
