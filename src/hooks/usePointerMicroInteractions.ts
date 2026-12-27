import { useEffect } from 'react';

export function usePointerMicroInteractions() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (prefersReduced || !isFinePointer) return;

    let rafId = 0;
    let lastX = 0;
    let lastY = 0;
    let lastTarget: HTMLElement | null = null;
    let activeCard: HTMLElement | null = null;
    let activeBtn: HTMLElement | null = null;

    const resetBtn = (btn: HTMLElement | null) => {
      if (btn) {
        btn.style.transform = '';
      }
    };

    const resetCard = (card: HTMLElement | null) => {
      if (card) {
        card.style.setProperty('--spot-opacity', '0');
      }
    };

    const update = () => {
      rafId = 0;
      const target = lastTarget;

      // 14. Card radial spotlight
      const nextCard = target?.closest<HTMLElement>('.spotlight-card') ?? null;
      if (activeCard && activeCard !== nextCard) {
        resetCard(activeCard);
      }
      activeCard = nextCard;
      if (activeCard) {
        const rect = activeCard.getBoundingClientRect();
        const x = lastX - rect.left;
        const y = lastY - rect.top;
        activeCard.style.setProperty('--spot-x', `${x.toFixed(1)}px`);
        activeCard.style.setProperty('--spot-y', `${y.toFixed(1)}px`);
        activeCard.style.setProperty('--spot-opacity', '1');
      }

      // 15. Magnetic pull on main CTA buttons
      const nextBtn = target?.closest<HTMLElement>('.magnetic-btn') ?? null;
      if (activeBtn && activeBtn !== nextBtn) {
        resetBtn(activeBtn);
      }
      activeBtn = nextBtn;
      if (activeBtn) {
        const rect = activeBtn.getBoundingClientRect();
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.5;
        const dx = Math.max(-8, Math.min(8, (lastX - cx) * 0.22));
        const dy = Math.max(-6, Math.min(6, (lastY - cy) * 0.26));
        activeBtn.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
      lastTarget = e.target as HTMLElement | null;
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    const onPointerLeave = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      resetCard(activeCard);
      resetBtn(activeBtn);
      activeCard = null;
      activeBtn = null;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      resetCard(activeCard);
      resetBtn(activeBtn);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);
}
