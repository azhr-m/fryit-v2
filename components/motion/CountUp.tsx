'use client';

import { useEffect, useRef } from 'react';
import { clamp01, prefersReducedMotion } from './useScrollProgress';

/**
 * Wraps server-rendered stats. Elements with `data-count` count up from 0
 * over 900ms (ease-out cubic) the first time 40% of the block is visible.
 * Without JS or with reduced motion, the final numbers simply stay.
 */
export function CountUp({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    if (!box || prefersReducedMotion()) return;
    const nums = [...box.querySelectorAll<HTMLElement>('[data-count]')];
    const rect = box.getBoundingClientRect();
    // Already on screen (e.g. reload mid-page): leave the final numbers, don't flash.
    if (rect.top < window.innerHeight && rect.bottom > 0) return;
    nums.forEach((el) => (el.textContent = '0'));

    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (now: number) => {
          const k = clamp01((now - t0) / 900);
          const e = 1 - Math.pow(1 - k, 3);
          nums.forEach((el) => (el.textContent = String(Math.round(Number(el.dataset.count) * e))));
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(box);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      nums.forEach((el) => (el.textContent = el.dataset.count ?? ''));
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
