'use client';

import { useEffect, useRef } from 'react';

/**
 * Adds `is-in` once the element enters the viewport. The hidden start state
 * lives in CSS behind `.js` + `prefers-reduced-motion: no-preference`,
 * so content stays visible without JS.
 */
export function Reveal({
  className,
  children,
  threshold = 0.12,
}: {
  className?: string;
  children: React.ReactNode;
  threshold?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        el.classList.add('is-in');
        io.disconnect();
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
