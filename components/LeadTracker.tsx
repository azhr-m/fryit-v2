'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * One delegated listener: any click on `a[data-lead]` (call, WhatsApp,
 * directions) is reported to GA4 as a `generate_lead` conversion (when NEXT_PUBLIC_GA_ID is set).
 * Keeps every order link a plain server-rendered <a>.
 */
export function LeadTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[data-lead]');
      if (!link) return;
      const method = link.dataset.lead ?? 'unknown';
      const location = link.dataset.leadLocation ?? 'unknown';
      window.gtag?.('event', 'generate_lead', { method, location });
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);
  return null;
}
