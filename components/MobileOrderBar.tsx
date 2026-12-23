'use client';

import { Phone, ShoppingBag } from 'lucide-react';
import { useEffect, useState } from 'react';
import { telHref } from '@/data/business';
import { openCart, useCart } from '@/lib/cart';
import { whatsappUrl } from '@/lib/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

/**
 * Sticky Call / WhatsApp bar under 768px. Once the cart has items, WhatsApp becomes "Cart".
 * Hidden while the order band is on screen, unless there is a cart to check out.
 */
export function MobileOrderBar() {
  const [bandVisible, setBandVisible] = useState(false);
  const cart = useCart();
  const hidden = bandVisible && cart.count === 0;

  useEffect(() => {
    const band = document.getElementById('order');
    if (!band) return;
    const io = new IntersectionObserver(([entry]) => setBandVisible(entry.isIntersecting), { threshold: 0 });
    io.observe(band);
    return () => io.disconnect();
  }, []);

  return (
    <nav className="order-bar" aria-label="Quick order" data-hidden={hidden || undefined} inert={hidden}>
      <a className="bar-call" href={telHref(0)} data-lead="call" data-lead-location="mobile-bar">
        <Phone size={20} strokeWidth={2.75} aria-hidden="true" /> Call
      </a>
      {cart.count > 0 ? (
        <button type="button" className="bar-wa bar-cart" onClick={openCart}>
          <ShoppingBag size={20} strokeWidth={2.5} aria-hidden="true" /> Cart
          <span className="bar-badge">{cart.count}</span>
          <span className="sr-only">
            {' '}
            {cart.count === 1 ? 'item' : 'items'}
          </span>
        </button>
      ) : (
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
      )}
    </nav>
  );
}
