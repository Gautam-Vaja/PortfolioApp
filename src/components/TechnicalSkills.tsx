import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SKILL_CATEGORIES } from '../data/portfolio-data';
import { ScrollReveal } from './ui/MotionPrimitives';

export default function TechnicalSkills() {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [selectedSkill, setSelectedSkill] = useState<{
    categoryId: string;
    name: string;
    level: string;
    description: string;
  } | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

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
    <section id="skills" className="py-14 sm:py-20 lg:py-24 border-t border-[var(--border-subtle)]">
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
          {visibleCategories.map((category) => {
            const activeInCategory =
              selectedSkill && selectedSkill.categoryId === category.id
                ? selectedSkill
                : null;

            return (
              <ScrollReveal key={category.id} yOffset={12} className="space-y-2.5">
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
                      <motion.button
                        key={skill.name}
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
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
                        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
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
                      </motion.button>
                    );
                  })}
                </div>

                <AnimatePresence>
                  {activeInCategory && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="surface-card rounded-2xl px-4 py-3 text-xs flex flex-wrap items-center justify-between gap-2"
                    >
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
                    </motion.div>
                  )}
                </AnimatePresence>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
