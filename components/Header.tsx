'use client';

import { useEffect, useState } from 'react';
import { telHref } from '@/data/business';
import { whatsappUrl } from '@/lib/whatsapp';
import { Logo } from './Logo';
import { WhatsAppIcon } from './WhatsAppIcon';

/** `home={false}` points the logo and section links back to the homepage. */
export function Header({ home = true }: { home?: boolean }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 8);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <a href={home ? '#top' : '/'} className="logo" aria-label={home ? 'Fry It, back to top' : 'Fry It, home'}>
        <Logo />
      </a>
      <nav className="site-nav" aria-label="Main">
        <a href={home ? '#menu' : '/menu/'}>Menu</a>
        <a href={home ? '#how' : '/#how'}>How to order</a>
        <a href="#visit">Visit</a>
      </nav>
      <div className="header-actions">
        <a
          href={whatsappUrl()}
          className="btn-wa"
          aria-label="Order on WhatsApp"
          target="_blank"
          rel="noopener"
          data-lead="whatsapp"
          data-lead-location="header"
        >
          <WhatsAppIcon />
        </a>
        <a href={telHref(0)} className="btn-order" data-lead="call" data-lead-location="header">
          Order now
        </a>
      </div>
    </header>
  );
}
