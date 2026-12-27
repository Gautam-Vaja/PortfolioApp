import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Moon, Sun, Menu, X, FileText, ArrowUpRight, Download } from 'lucide-react';
import { RESUME_DOWNLOAD_NAME, RESUME_PDF_PATH } from '../data/portfolio-data';
import { scrollToTarget } from '../hooks/useSmoothScroll';

interface HeaderNavProps {
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Apps', href: '#projects' },
  { id: 'ai-projects', label: 'AI', href: '#ai-projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

export default function HeaderNav({ onOpenResume }: HeaderNavProps) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  const progressBarRef = useRef<HTMLDivElement>(null);
  const navContainerRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const pillRef = useRef<HTMLSpanElement>(null);
  const themeBtnRef = useRef<HTMLButtonElement>(null);

  const applyThemeDom = useCallback((next: 'light' | 'dark', persist = true) => {
    setTheme(next);
    document.documentElement.dataset.theme = next;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    if (meta) {
      meta.content = next;
    }
    const themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.content = next === 'dark' ? '#0a0c13' : '#f6f7fb';
    }
    if (persist) {
      try {
        localStorage.setItem('gv-color-scheme', next);
      } catch {
        // Ignore storage errors
      }
    }
  }, []);

  // Sync initial theme & cross-tab updates
  useEffect(() => {
    try {
      const current =
        document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
      setTheme(current);
    } catch {
      setTheme('light');
    }

    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'gv-color-scheme' && (e.newValue === 'light' || e.newValue === 'dark')) {
        applyThemeDom(e.newValue, false);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [applyThemeDom]);

  // 8. Top thin gradient scroll progress bar via rAF
  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 18);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.max(0, Math.min(1, scrollTop / docHeight)) : 0;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // 10. Track active section via IntersectionObserver for sliding navbar pill
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const visibleMap = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleMap.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleMap.delete(entry.target.id);
          }
        }

        if (window.scrollY < 220) {
          setActiveId('');
          return;
        }

        if (visibleMap.size > 0) {
          // Pick top-most or highest-ratio visible section
          let bestId = '';
          let bestScore = -1;
          for (const [id, ratio] of visibleMap.entries()) {
            if (ratio > bestScore) {
              bestScore = ratio;
              bestId = id;
            }
          }
          if (bestId) setActiveId(bestId);
        }
      },
      { rootMargin: '-22% 0px -55% 0px', threshold: [0, 0.15, 0.4, 0.7] }
    );

    sections.forEach((sec) => observer.observe(sec));

    const checkTop = () => {
      if (window.scrollY < 180) setActiveId('');
    };
    window.addEventListener('scroll', checkTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', checkTop);
    };
  }, []);

  // Position sliding pill behind active link & close mobile drawer on resize/Escape
  useEffect(() => {
    const updatePill = () => {
      const pill = pillRef.current;
      const nav = navContainerRef.current;
      if (!pill || !nav) return;

      const activeLink = activeId ? linkRefs.current[activeId] : null;
      if (!activeLink) {
        pill.style.opacity = '0';
        return;
      }

      const navRect = nav.getBoundingClientRect();
      const linkRect = activeLink.getBoundingClientRect();
      const offsetX = linkRect.left - navRect.left;

      pill.style.opacity = '1';
      pill.style.width = `${linkRect.width}px`;
      pill.style.transform = `translate3d(${offsetX}px, 0, 0)`;
    };

    updatePill();
    window.addEventListener('resize', updatePill, { passive: true });
    return () => window.removeEventListener('resize', updatePill);
  }, [activeId]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // 13. Circular View Transitions reveal from theme toggle button (650ms with fallback)
  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    const doc = document as ViewTransitionDocument;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const btn = themeBtnRef.current;

    if (!doc.startViewTransition || prefersReduced || !btn) {
      applyThemeDom(nextTheme);
      return;
    }

    const rect = btn.getBoundingClientRect();
    const x = rect.left + rect.width * 0.5;
    const y = rect.top + rect.height * 0.5;
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = doc.startViewTransition(() => {
      applyThemeDom(nextTheme);
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${maxRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 650,
            easing: 'cubic-bezier(0.2, 0.75, 0.1, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      })
      .catch(() => {
        // Ignore if transition skipped
      });
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    scrollToTarget(href, { offset: -72 });
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-nav)] backdrop-blur-md transition-shadow duration-300 ${
        isScrolled ? 'shadow-sm' : ''
      }`}
      style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
    >
      {/* 8. Thin Gradient Scroll Progress Bar at very top */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] overflow-hidden"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[var(--accent-coral)] via-violet-500 to-sky-500 will-change-transform"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 sm:py-3">
        {/* Left Brand Mark */}
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, '#top')}
          className="flex items-center gap-2.5 text-sm font-bold tracking-tight text-[var(--text-primary)] no-underline"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--text-primary)] text-xs font-extrabold text-[var(--bg-surface)] shadow-sm transition-transform hover:scale-105">
            GV
          </span>
          <span className="hidden sm:inline md:hidden lg:inline">Gautam Vaja</span>
        </a>

        {/* 10. Center Primary Navigation with Sliding Active Pill */}
        <nav
          ref={navContainerRef}
          aria-label="Primary"
          className="relative hidden md:flex items-center gap-0.5 lg:gap-1"
        >
          <span
            ref={pillRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 h-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xs"
            style={{
              opacity: 0,
              transition:
                'transform 0.45s cubic-bezier(0.2, 0.75, 0.1, 1), width 0.45s cubic-bezier(0.2, 0.75, 0.1, 1), opacity 0.25s ease',
            }}
          />
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                ref={(el) => {
                  linkRefs.current[link.id] = el;
                }}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative z-10 rounded-full px-2.5 lg:px-3.5 py-1.5 text-xs font-semibold transition-colors no-underline ${
                  isActive
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            ref={themeBtnRef}
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-all hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] active:scale-95 cursor-pointer"
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5 text-[var(--accent-coral-text)]" aria-hidden="true" />
            <span>Resume</span>
          </button>

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="magnetic-btn pill-btn-primary inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-coral)] px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:-translate-y-0.5 active:scale-95 no-underline sm:px-4"
          >
            <span>Hire Me</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-4 md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`rounded-xl px-3 py-2.5 text-sm font-semibold no-underline ${
                  activeId === link.id
                    ? 'bg-[var(--bg-surface-alt)] text-[var(--accent-coral-text)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-alt)] hover:text-[var(--text-primary)]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="mt-1 flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] px-3 py-2.5 text-left text-sm font-semibold text-[var(--text-primary)] cursor-pointer"
            >
              <FileText className="h-4 w-4 text-[var(--accent-coral-text)]" aria-hidden="true" />
              <span>View Resume (CV)</span>
            </button>
            <a
              href={RESUME_PDF_PATH}
              download={RESUME_DOWNLOAD_NAME}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 rounded-xl bg-[var(--accent-coral)] px-3 py-2.5 text-sm font-bold text-white no-underline"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume PDF</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
