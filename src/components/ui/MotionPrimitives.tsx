import React, { useEffect, useRef, useState } from 'react';

interface ScrollRevealProps {
  delay?: number;
  className?: string;
  children: React.ReactNode;
}

export function ScrollReveal({
  delay = 0,
  className = '',
  children,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRevealed(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setRevealed(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.04, rootMargin: '0px 0px -36px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-revealed={revealed ? 'true' : 'false'}
      style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}
      className={`reveal-item ${className}`}
    >
      {children}
    </div>
  );
}

interface StaggerGridProps {
  staggerMs?: number;
  className?: string;
  children: React.ReactNode;
}

export function StaggerGrid({
  staggerMs = 60,
  className = '',
  children,
}: StaggerGridProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRevealed(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setRevealed(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.04, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const childArray = React.Children.toArray(children);

  return (
    <div ref={ref} className={className}>
      {childArray.map((child, idx) => {
        if (!React.isValidElement<{ className?: string; style?: React.CSSProperties }>(child)) {
          return child;
        }
        return React.cloneElement(child, {
          'data-revealed': revealed ? 'true' : 'false',
          className: `reveal-item ${child.props.className || ''}`.trim(),
          style: {
            ...child.props.style,
            '--reveal-delay': `${idx * staggerMs}ms`,
          } as React.CSSProperties,
        } as React.Attributes & Record<string, unknown>);
      })}
    </div>
  );
}

interface StaggerCardProps {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export function StaggerCard({ className = '', style, children, ...rest }: StaggerCardProps) {
  return (
    <div className={className} style={style} {...rest}>
      {children}
    </div>
  );
}
