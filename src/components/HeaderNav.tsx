import React, { useEffect, useState } from 'react';
import { Moon, Sun, Menu, X, FileText, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { scrollToTarget } from '../hooks/useSmoothScroll';

interface HeaderNavProps {
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Apps', href: '#projects' },
  { label: 'AI', href: '#ai-projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function HeaderNav({ onOpenResume }: HeaderNavProps) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    try {
      const current =
        document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
      setTheme(current);
    } catch {
      setTheme('light');
    }

    const onScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'gv-color-scheme' && (e.newValue === 'light' || e.newValue === 'dark')) {
        applyTheme(e.newValue, false);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const applyTheme = (next: 'light' | 'dark', persist = true) => {
    setTheme(next);
    document.documentElement.dataset.theme = next;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    if (meta) {
      meta.content = next;
    }
    if (persist) {
      try {
        localStorage.setItem('gv-color-scheme', next);
      } catch {
        // Ignore storage errors in restricted environments
      }
    }
  };

  const toggleTheme = () => {
    applyTheme(theme === 'light' ? 'dark' : 'light');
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
          <span className="hidden sm:inline">Gautam Vaja</span>
        </a>

        {/* Center Primary Navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-5 lg:gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="rounded-md px-1 py-1 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] no-underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Controls: Theme Toggle, Resume, Hire CTA */}
        <div className="flex items-center gap-2">
          <button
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
            className="pill-btn-primary inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-coral)] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5 active:scale-95 no-underline sm:px-4"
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

      {/* Scroll Reading Progress Bar */}
      <motion.div
        aria-hidden="true"
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[var(--accent-coral)] via-violet-500 to-sky-500"
        style={{ scaleX }}
      />

      {/* Animated Mobile Dropdown Navigation */}
      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1.5 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg-surface-alt)] hover:text-[var(--text-primary)] no-underline"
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
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
