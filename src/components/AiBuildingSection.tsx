import React, { useState } from 'react';
import {
  Sparkles,
  Send,
  ArrowUpRight,
  Eye,
  Database,
  Route,
  Palette,
  Zap,
  CheckCircle2,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PROJECTS } from '../data/portfolio-data';
import { Project } from '../types/portfolio';
import { ScrollReveal } from './ui/MotionPrimitives';

interface AiBuildingSectionProps {
  onSelectProject: (project: Project) => void;
}

const SAMPLE_PROMPTS = [
  {
    label: 'Offline SQLite cache?',
    reply:
      'Every prompt and Gemini response is saved into local SQLite immediately, allowing instant thread recall without internet access.',
  },
  {
    label: 'How does GoRouter help?',
    reply:
      'GoRouter handles declarative navigation between chat threads, history archive, and theme settings with clean deep links.',
  },
  {
    label: 'Streaming responses?',
    reply:
      'Dart async streams render formatted Markdown tokens from Google Gemini API smoothly with minimal latency.',
  },
];

export default function AiBuildingSection({ onSelectProject }: AiBuildingSectionProps) {
  const aiProject = PROJECTS.find((p) => p.id === 'ai-assistant') || PROJECTS[1];
  const [messages, setMessages] = useState([
    {
      sender: 'user',
      text: 'How does this Flutter chat app handle offline persistence?',
    },
    {
      sender: 'ai',
      text: 'It combines real-time Google Gemini API streaming with a local SQLite storage engine and declarative GoRouter navigation.',
    },
  ]);
  const [draft, setDraft] = useState('');

  const pushExchange = (promptText: string, customReply?: string) => {
    const trimmed = promptText.trim();
    if (!trimmed) return;
    const reply =
      customReply ||
      `Simulated Gemini preview for "${trimmed}": processed asynchronously in Dart and cached locally via SQLite.`;
    setMessages((prev) => [
      ...prev.slice(-2),
      { sender: 'user', text: trimmed },
      { sender: 'ai', text: reply },
    ]);
    setDraft('');
  };

  return (
    <section id="ai-projects" className="py-14 sm:py-20 lg:py-24 border-t border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
        {/* Section Header */}
        <ScrollReveal className="max-w-2xl space-y-2">
          <p className="text-xs font-mono-label font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
            03 / AI &amp; Intelligent Workflows
          </p>
          <h2 className="section-display-title font-extrabold tracking-tight text-[var(--text-primary)]">
            Building with{' '}
            <span className="font-serif-italic text-[var(--accent-coral-text)]">
              AI.
            </span>
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Pairing generative AI APIs with offline-first local databases and clean mobile UX.
          </p>
        </ScrollReveal>

        {/* Wide AI Feature Showcase Card */}
        <ScrollReveal>
          <article className="surface-card wash-amber rounded-3xl p-5 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
              {/* Left Details */}
              <div className="min-w-0 lg:col-span-6 space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-600 px-3 py-1 text-[10px] font-mono-label font-bold uppercase tracking-wider text-white">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    {aiProject.badge}
                  </span>
                  <span className="text-xs font-medium text-[var(--text-muted)]">
                    Cross-Platform Mobile
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                    {aiProject.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-[var(--text-muted)]">
                    {aiProject.subtitle}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {aiProject.longDescription}
                </p>

                <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                  {aiProject.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-600 dark:text-violet-400"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {aiProject.technologies.map((tech) => (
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
                    onClick={() => onSelectProject(aiProject)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--text-primary)] px-4 py-2.5 text-xs font-bold text-[var(--bg-surface)] transition-transform hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Full Architecture</span>
                  </button>
                  <a
                    href={aiProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-bold text-[var(--text-primary)] transition-all hover:-translate-y-0.5 hover:border-[var(--text-primary)] no-underline"
                  >
                    <span>GitHub Source</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Right Interactive Simulator Panel */}
              <div className="min-w-0 lg:col-span-6">
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5 shadow-sm space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
                    <div>
                      <div className="text-[11px] font-mono-label font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        Interactive Preview
                      </div>
                      <div className="text-sm font-bold text-[var(--text-primary)]">
                        Gemini Stream + SQLite Cache
                      </div>
                    </div>
                    <span className="rounded-full bg-emerald-500/12 px-2.5 py-1 text-[10px] font-mono-label font-bold text-emerald-700 dark:text-emerald-300">
                      Offline Ready
                    </span>
                  </div>

                  {/* Quick Sample Chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {SAMPLE_PROMPTS.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => pushExchange(item.label, item.reply)}
                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-1.5 text-[11px] font-semibold text-[var(--text-secondary)] transition-colors hover:border-violet-500/50 hover:text-[var(--text-primary)] cursor-pointer"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>

                  {/* Message Thread */}
                  <div
                    className="space-y-2.5 rounded-xl bg-[var(--bg-page)] p-3.5 max-h-56 overflow-y-auto"
                    aria-live="polite"
                  >
                    {messages.map((msg, idx) => (
                      <motion.div
                        key={`${idx}-${msg.text.slice(0, 14)}`}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22 }}
                        className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[88%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
                            msg.sender === 'user'
                              ? 'bg-[var(--text-primary)] text-[var(--bg-surface)]'
                              : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                          }`}
                        >
                          {msg.text}
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Interactive Input Bar */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      pushExchange(draft);
                    }}
                    className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2"
                  >
                    <label htmlFor="ai-preview-prompt" className="visually-hidden">
                      Try a sample AI chat message
                    </label>
                    <input
                      id="ai-preview-prompt"
                      type="text"
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      placeholder="Test a chat prompt in preview..."
                      className="min-w-0 flex-1 bg-transparent text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Send test prompt"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-coral)] text-white transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </form>
                </div>
              </div>
            </div>

            {/* Bottom 4 Architecture KPIs inside the card */}
            <div className="grid grid-cols-1 gap-3 border-t border-[var(--border-subtle)] pt-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: Zap, label: 'Low-Latency Streams', desc: 'Formatted Markdown replies' },
                { icon: Database, label: 'SQLite Persistence', desc: 'Offline thread history' },
                { icon: Route, label: 'GoRouter Deep Links', desc: 'Declarative route tree' },
                { icon: Palette, label: 'Adaptive Theme', desc: 'Dynamic light & dark UI' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.18 }}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5"
                  >
                    <Icon className="h-4 w-4 text-[var(--accent-coral-text)]" aria-hidden="true" />
                    <div className="mt-1.5 text-xs font-extrabold text-[var(--text-primary)]">
                      {item.label}
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">{item.desc}</div>
                  </motion.div>
                );
              })}
            </div>
          </article>
        </ScrollReveal>
      </div>
    </section>
  );
}
