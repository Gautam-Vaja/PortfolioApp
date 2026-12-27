import React, { useEffect, useRef } from 'react';
import { X, Printer, Download, ExternalLink } from 'lucide-react';
import {
  PERSONAL_INFO,
  RESUME_DOWNLOAD_NAME,
  RESUME_PDF_PATH,
} from '../data/portfolio-data';
import { setScrollPaused } from '../hooks/useSmoothScroll';
import ResumeDocument from './ResumeDocument';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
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
  }, [isOpen]);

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
      aria-labelledby="resume-title"
      onClose={onClose}
      className="portfolio-dialog"
    >
      {/* Top Control Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-4 py-3 sm:px-6 sm:py-3.5 print:hidden">
        <div className="flex min-w-0 items-center gap-2">
          <span className="hidden text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] sm:inline">
            Curriculum Vitae
          </span>
          <span className="hidden text-xs text-[var(--text-muted)] sm:inline">·</span>
          <span className="truncate text-xs font-mono-label font-semibold text-[var(--accent-coral-text)]">
            {PERSONAL_INFO.name}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={RESUME_PDF_PATH}
            download={RESUME_DOWNLOAD_NAME}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-coral)] px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition-opacity hover:opacity-90 no-underline"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download PDF</span>
          </a>

          <a
            href={RESUME_PDF_PATH}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Resume PDF in new tab"
            className="hidden sm:inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)] no-underline"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open</span>
          </a>

          <button
            type="button"
            onClick={() => window.print()}
            aria-label="Print resume"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)] cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Print</span>
          </button>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close resume"
            autoFocus
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer sm:h-8 sm:w-8"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Printable Document Body matching uploaded PDF */}
      <div data-lenis-prevent className="flex-1 overflow-y-auto p-4 sm:p-10 print:p-0">
        <ResumeDocument />
      </div>
    </dialog>
  );
}
