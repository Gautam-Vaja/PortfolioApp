import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (prefersReduced || !isFinePointer) return;

    setEnabled(true);

    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let rafId = 0;
    let isShown = false;
    let isHovered = false;

    const render = () => {
      rafId = 0;
      const dx = mouseX - curX;
      const dy = mouseY - curY;

      // Smooth lerp 0.22
      curX += dx * 0.22;
      curY += dy * 0.22;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0)`;
      }

      if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) {
        rafId = requestAnimationFrame(render);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isShown) {
        isShown = true;
        curX = mouseX;
        curY = mouseY;
        setVisible(true);
      }

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, [role="tab"], [role="button"], input, textarea, select')
      );
      if (interactive !== isHovered) {
        isHovered = interactive;
        setHovered(interactive);
      }

      if (!rafId) {
        rafId = requestAnimationFrame(render);
      }
    };

    const onLeave = () => {
      isShown = false;
      setVisible(false);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
      style={{
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.25s cubic-bezier(0.2, 0.75, 0.1, 1)',
      }}
    >
      <div
        ref={ringRef}
        className="fixed left-0 top-0 -ml-4 -mt-4 h-8 w-8 rounded-full border-[1.75px] will-change-transform"
        style={{
          borderColor: hovered ? 'var(--accent-coral)' : 'var(--border-strong)',
          backgroundColor: hovered ? 'var(--accent-coral-soft)' : 'transparent',
          scale: hovered ? '1.65' : '1',
          transition:
            'scale 0.25s cubic-bezier(0.2, 0.75, 0.1, 1), border-color 0.2s ease, background-color 0.2s ease',
        }}
      />
    </div>
  );
}
