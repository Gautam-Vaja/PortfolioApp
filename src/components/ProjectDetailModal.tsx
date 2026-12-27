import React, { useEffect, useRef } from 'react';
import { X, Github, Check } from 'lucide-react';
import { Project } from '../types/portfolio';
import ProjectMockupVisual from './ProjectMockupVisual';
import { setScrollPaused } from '../hooks/useSmoothScroll';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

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
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-6 py-4">
        <div className="flex items-center gap-3">
          <span
            className="h-3 w-3 rounded-full"
            style={{ backgroundColor: project?.accentColor || 'var(--accent-coral)' }}
            aria-hidden="true"
          />
          <div>
            <span className="text-[11px] font-mono-label font-semibold uppercase tracking-wider text-[var(--accent-coral-text)]">
              {project?.badge}
            </span>
            <h1
              id="modal-project-title"
              className="text-lg font-extrabold text-[var(--text-primary)] sm:text-xl"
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
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Scrollable Body */}
      <div data-lenis-prevent className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
        <div className="relative flex min-h-[220px] items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#0b101b] p-5">
          <div className="w-full max-w-lg">
            <ProjectMockupVisual type={project?.visualType || 'pilonmagic'} />
          </div>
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
