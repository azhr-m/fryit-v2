'use client';

import { Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { telHref } from '@/data/business';
import { whatsappUrl } from '@/lib/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

/** Sticky Call / WhatsApp bar under 768px. Hidden while the order band is on screen. */
export function MobileOrderBar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const band = document.getElementById('order');
    if (!band) return;
    const io = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), { threshold: 0 });
    io.observe(band);
    return () => io.disconnect();
  }, []);

  return (
    <nav className="order-bar" aria-label="Quick order" data-hidden={hidden || undefined} inert={hidden}>
      <a className="bar-call" href={telHref(0)} data-lead="call" data-lead-location="mobile-bar">
        <Phone size={20} strokeWidth={2.75} aria-hidden="true" /> Call
      </a>
      <a
        className="bar-wa"
        href={whatsappUrl()}
        target="_blank"
        rel="noopener"
        data-lead="whatsapp"
        data-lead-location="mobile-bar"
      >
        <WhatsAppIcon size={20} /> WhatsApp
      </a>
    </nav>
  );
}
