import { business, telHref } from '@/data/business';
import { menu, menuUpdated, menuUpdatedLabel } from '@/data/menu';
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
      <p className="menu-note">
        Open a category, then tap any item to order it on WhatsApp, or call{' '}
        <a href={telHref(0)} data-lead="call" data-lead-location="menu-note">
          {business.phonesDisplay[0]}
        </a>
        .
      </p>
    </section>
  );
}
