import React, { useEffect, useRef, useState } from 'react';
import { X, Github, Check, Layers, Smartphone } from 'lucide-react';
import { Project } from '../types/portfolio';
import ProjectMockupVisual from './ProjectMockupVisual';
import { setScrollPaused } from '../hooks/useSmoothScroll';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeShotIdx, setActiveShotIdx] = useState(0);
  const [showInteractiveSim, setShowInteractiveSim] = useState(false);

  useEffect(() => {
    setActiveShotIdx(0);
    setShowInteractiveSim(false);
  }, [project?.id]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
      setScrollPaused(true);
    } else {
      if (dialog.open) {
        dialog.close();
      }
      setScrollPaused(false);
    }

    return () => {
      setScrollPaused(false);
    };
  }, [project]);

  // Fallback light dismiss where dialog[closedby] is not natively supported
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as React.DialogHTMLAttributes<HTMLDialogElement>)}
      aria-labelledby="modal-project-title"
      onClose={onClose}
      className="portfolio-dialog"
    >
      {/* Top Modal Header */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-4 py-3.5 sm:px-6 sm:py-4">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <span
            className="h-3 w-3 shrink-0 rounded-full"
            style={{ backgroundColor: project?.accentColor || 'var(--accent-coral)' }}
            aria-hidden="true"
          />
          <div className="min-w-0">
            <span className="block truncate text-[11px] font-mono-label font-semibold uppercase tracking-wider text-[var(--accent-coral-text)]">
              {project?.badge}
            </span>
            <h1
              id="modal-project-title"
              className="truncate text-base font-extrabold text-[var(--text-primary)] sm:text-xl"
            >
              {project?.title}
            </h1>
          </div>
        </div>

        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close project modal"
          autoFocus
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer sm:h-8 sm:w-8"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Scrollable Body */}
      <div data-lenis-prevent className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-5 sm:space-y-6">
        <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#0b101b] p-4 sm:p-6">
          {project?.screenshots && project.screenshots.length > 0 && !showInteractiveSim ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-mono-label text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  <Smartphone className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
                  <span>
                    {project.screenshots[Math.min(activeShotIdx, project.screenshots.length - 1)]?.label} Screen
                  </span>
                </span>
                {(['ai-assistant', 'weather', 'mini-social', 'expense'] as const).includes(
                  project.visualType as 'ai-assistant' | 'weather' | 'mini-social' | 'expense'
                ) && (
                  <button
                    type="button"
                    onClick={() => setShowInteractiveSim(true)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 py-1 text-[11px] font-semibold text-slate-200 hover:bg-white/15 cursor-pointer"
                  >
                    <Layers className="h-3 w-3" aria-hidden="true" />
                    <span>Interactive Mockup</span>
                  </button>
                )}
              </div>

              <div className="flex flex-col items-center gap-5 md:flex-row md:items-center md:justify-center">
                <div
                  className={
                    project.frameType === 'desktop'
                      ? 'w-full max-w-md overflow-hidden rounded-xl border border-white/15 bg-[#e6eef3] shadow-2xl'
                      : 'w-full max-w-[215px] aspect-[9/19.3] overflow-hidden rounded-[28px] border-[5px] border-[#252a3d] bg-[#0d1018] shadow-2xl'
                  }
                >
                  <img
                    src={project.screenshots[Math.min(activeShotIdx, project.screenshots.length - 1)]?.src}
                    alt={`${project.title} — ${
                      project.screenshots[Math.min(activeShotIdx, project.screenshots.length - 1)]?.label
                    }`}
                    className={
                      project.frameType === 'desktop'
                        ? 'aspect-[16/10] w-full object-contain'
                        : 'h-full w-full object-cover object-top'
                    }
                  />
                </div>

                <div className="flex w-full flex-col gap-3 md:max-w-[240px]">
                  {project.screenshots[Math.min(activeShotIdx, project.screenshots.length - 1)]?.caption && (
                    <p className="text-xs leading-relaxed text-slate-300">
                      {project.screenshots[Math.min(activeShotIdx, project.screenshots.length - 1)]?.caption}
                    </p>
                  )}
                  <div className="grid grid-cols-2 gap-2">
                    {project.screenshots.map((shot, idx) => (
                      <button
                        key={shot.src}
                        type="button"
                        onClick={() => setActiveShotIdx(idx)}
                        aria-pressed={activeShotIdx === idx}
                        className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left text-[11px] font-semibold transition-all cursor-pointer ${
                          activeShotIdx === idx
                            ? 'border-orange-400 bg-white/14 text-white'
                            : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/25'
                        }`}
                      >
                        <img
                          src={shot.src}
                          alt={shot.label}
                          className={`rounded object-cover object-top shrink-0 ${
                            project.frameType === 'desktop' ? 'h-8 w-12 bg-[#e6eef3] object-contain' : 'h-10 w-5'
                          }`}
                        />
                        <span className="truncate">{shot.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {project?.screenshots && project.screenshots.length > 0 && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setShowInteractiveSim(false)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 py-1 text-[11px] font-semibold text-slate-200 hover:bg-white/15 cursor-pointer"
                  >
                    <Smartphone className="h-3 w-3" aria-hidden="true" />
                    <span>Back to App Screenshots</span>
                  </button>
                </div>
              )}
              <div className="mx-auto w-full max-w-lg">
                <ProjectMockupVisual type={project?.visualType || 'pilonmagic'} />
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="space-y-4 text-left md:col-span-2">
            <div>
              <h2 className="text-xs font-mono-label font-bold uppercase tracking-wider text-[var(--accent-coral-text)]">
                Project Overview
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project?.longDescription || project?.description}
              </p>
            </div>

            <div>
              <h2 className="text-xs font-mono-label font-bold uppercase tracking-wider text-[var(--accent-coral-text)]">
                Key Features &amp; Highlights
              </h2>
              <ul className="mt-2 space-y-2">
                {project?.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-coral-text)]"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="h-fit space-y-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-5 text-left">
            <div>
              <div className="text-[11px] font-mono-label uppercase text-[var(--text-muted)]">
                Category
              </div>
              <div className="mt-1 text-sm font-bold capitalize text-[var(--text-primary)]">
                {project?.category.replace('-', ' ')}
              </div>
            </div>

            <div>
              <div className="text-[11px] font-mono-label uppercase text-[var(--text-muted)]">
                Technologies Used
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {project?.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1 text-[11px] font-mono-label text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project?.githubUrl && (
              <div className="pt-1">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--text-primary)] px-4 py-2.5 text-xs font-bold text-[var(--bg-surface)] transition-opacity hover:opacity-90 no-underline"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>View Source on GitHub</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
