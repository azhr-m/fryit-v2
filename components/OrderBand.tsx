import Image from 'next/image';
import { Phone } from 'lucide-react';
import { business, telHref } from '@/data/business';
import { menu } from '@/data/menu';
import { whatsappUrl } from '@/lib/whatsapp';
import { Flame } from './Logo';
import { Reveal } from './motion/Reveal';
import { WhatsAppIcon } from './WhatsAppIcon';

// Dishes not already shown in the hero, so the page doesn't repeat itself.
const tiles = ['Charcoal Grilled', 'Crispy Wrap', 'Chicken Nuggets · 6 pc', 'Tortilla Wrap'].map((name) => {
  const item = menu.flatMap((c) => c.items).find((i) => i.name === name);
  if (!item?.image) throw new Error(`OrderBand: menu item "${name}" missing or has no photo`);
  return { name: name.replace(/ · .*$/, ''), image: item.image };
});

export function OrderBand() {
  return (
    <section id="order" className="band" aria-labelledby="band-title">
      <Reveal className="band-panel">
        <div className="band-flame" aria-hidden="true">
          <Flame width="100%" height="100%" />
        </div>

        <div className="band-text">
          <span className="band-pill">{business.service}</span>
          <h2 id="band-title">Order on Call or WhatsApp</h2>
          <p className="band-lead">Tell us what you want. We fry it fresh and hand it over hot.</p>
          <div className="band-phones">
            {business.phones.map((_, i) => (
              <a key={i} href={telHref(i)} data-lead="call" data-lead-location="band">
                <Phone size={22} strokeWidth={2.5} aria-hidden="true" />
                {business.phonesDisplay[i]}
              </a>
            ))}
          </div>
          <a
            className="band-wa"
            href={whatsappUrl()}
            target="_blank"
            rel="noopener"
            data-lead="whatsapp"
            data-lead-location="band"
          >
            <WhatsAppIcon size={22} /> Order on WhatsApp
          </a>
        </div>

        <ul className="band-tiles" aria-hidden="true">
          {tiles.map((t, i) => (
            <li key={t.name} className="band-tile" style={{ '--stagger': `${150 + i * 90}ms` } as React.CSSProperties}>
              <Image src={t.image} alt="" fill sizes="(max-width: 900px) 40vw, 240px" quality={75} />
              <span>{t.name}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
