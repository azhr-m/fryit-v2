'use client';

import { useEffect, useRef, type RefObject } from 'react';

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const easeInOutQuad = (p: number) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);

/** 0 when the section's top hits the viewport top, 1 when its bottom hits the viewport bottom. */
export function sectionProgress(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  const span = r.height - window.innerHeight;
  return span > 0 ? clamp01(-r.top / span) : r.top <= 0 ? 1 : 0;
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Calls `onFrame(progress, reduced)` on scroll/resize, throttled to one rAF.
 * Only runs while the section is near the viewport.
 */
export function useScrollProgress<T extends HTMLElement>(
  onFrame: (progress: number, reduced: boolean) => void,
): RefObject<T | null> {
  const ref = useRef<T>(null);
  const cb = useRef(onFrame);
  useEffect(() => {
    cb.current = onFrame;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;
    let active = true;

    const tick = () => {
      raf = 0;
      cb.current(sectionProgress(el), mq.matches);
    };
    const schedule = () => {
      if (active && !raf) raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        active = entry.isIntersecting;
        // Always paint one frame on enter/leave so fast scrolls settle on the end state.
        if (!raf) raf = requestAnimationFrame(tick);
      },
      { rootMargin: '25% 0px' },
    );
    io.observe(el);

    tick();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    mq.addEventListener('change', schedule);
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      mq.removeEventListener('change', schedule);
      cancelAnimationFrame(raf);
    };
  }, []);

  return ref;
}
