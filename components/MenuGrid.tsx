import { business, telHref } from '@/data/business';
import { menu, menuUpdated, menuUpdatedLabel } from '@/data/menu';
import { menuPagePath, menuPages } from '@/data/menuPages';
import Image from 'next/image';
import { Download, Expand } from 'lucide-react';
import printedMenu from '@/assets/images/printed-menu.png';
import { MenuCard } from './MenuCard';
import { Reveal } from './motion/Reveal';

export function MenuGrid() {
  return (
    <section id="menu" className="menu" aria-labelledby="menu-title">
      <div className="section-head">
        <div className="eyebrow">The menu</div>
        <h2 id="menu-title" className="h2">
          Pick a category
        </h2>
        <p className="section-sub">Every item and price, ready to order on Call or WhatsApp.</p>
        <p className="menu-updated">
          Menu updated <time dateTime={menuUpdated}>{menuUpdatedLabel}</time> · Prices in PKR
        </p>
      </div>
      <Reveal className="menu-grid">
        {menu.map((category, i) => (
          <div key={category.slug} className="menu-tile" style={{ '--stagger': `${i * 90}ms` } as React.CSSProperties}>
            <MenuCard category={category} />
          </div>
        ))}
      </Reveal>
      <nav className="mp-more" aria-label="Menu pages">
        <ul>
          <li>
            <a href="/menu/">Full menu and prices</a>
          </li>
          {menuPages.map((p) => (
            <li key={p.slug}>
              <a href={menuPagePath(p)}>{p.name}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="printed">
        <a className="printed-thumb" href="/menu/fryit-menu.png" target="_blank" rel="noopener">
          <Image
            src={printedMenu}
            alt="Fry It printed A4 menu with every category and price"
            fill
            sizes="(max-width: 767px) 60vw, 260px"
            placeholder="blur"
            quality={75}
          />
          <span className="sr-only"> (open full size)</span>
        </a>
        <div className="printed-text">
          <div className="eyebrow">Printed menu</div>
          <h3 className="printed-title">Take the full menu with you</h3>
          <p>
            The same menu we hand out at the counter, on one A4 page. Save it to your phone or print it for the office
            fridge.
          </p>
          <div className="printed-actions">
            <a className="printed-btn printed-btn-primary" href="/menu/fryit-menu.pdf" download="Fry-It-Menu.pdf">
              <Download size={20} strokeWidth={2.5} aria-hidden="true" />
              Download PDF
            </a>
            <a className="printed-btn printed-btn-ghost" href="/menu/fryit-menu.png" target="_blank" rel="noopener">
              <Expand size={18} strokeWidth={2.5} aria-hidden="true" />
              View full size
            </a>
          </div>
        </div>
      </div>
      <p className="menu-note">
        Open a category, add what you like to your cart and check out on WhatsApp, or call{' '}
        <a href={telHref(0)} data-lead="call" data-lead-location="menu-note">
          {business.phonesDisplay[0]}
        </a>
        .
      </p>
    </section>
  );
}
