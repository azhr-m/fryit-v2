import Image from 'next/image';
import { ArrowDown, Phone } from 'lucide-react';
import { business, telHref } from '@/data/business';
import { formatPrice, menu, menuStats, type MenuItem } from '@/data/menu';
import { whatsappUrl } from '@/lib/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

/** Looks an item up by name so the hero's price tags always match the menu. */
const item = (name: string) => {
  const found = menu.flatMap((c) => c.items).find((i) => i.name === name);
  if (!found?.image) throw new Error(`Hero: menu item "${name}" missing or has no photo`);
  return found as MenuItem & { image: NonNullable<MenuItem['image']> };
};

const shots = [
  { cls: 'shot-main', item: item('FryIt Power Smash'), sizes: '(max-width: 900px) 70vw, 420px', priority: true },
  { cls: 'shot-side', item: item('FryIt Special Zinger'), sizes: '(max-width: 900px) 50vw, 300px' },
  { cls: 'shot-top', item: item('Crispy Wings · 6 pc'), sizes: '(max-width: 900px) 36vw, 220px' },
];

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="hero-eyebrow intro-eyebrow" data-intro>
          <span className="hero-dot" aria-hidden="true" />
          {business.address.area}, {business.address.city}
        </p>
        <h1 id="hero-title" className="intro-h1" data-intro>
          Hot, fast, <em>handed over.</em>
          <span className="sr-only">
            {' '}
            Fry It: burgers, wraps, fries, pasta and wings in Satellite Town, Gujranwala.
          </span>
        </h1>
        <p className="hero-lead intro-sub" data-intro>
          Smash burgers, zingers, wraps, loaded fries and wings, made to order for {business.service.toLowerCase()}.
          Menu from <strong>{formatPrice(menuStats.minPrice)}</strong>.
        </p>
        <div className="hero-ctas intro-ctas" data-intro>
          <a
            className="hero-btn hero-btn-primary"
            href={whatsappUrl()}
            target="_blank"
            rel="noopener"
            data-lead="whatsapp"
            data-lead-location="hero"
          >
            <WhatsAppIcon size={22} />
            Order on WhatsApp
          </a>
          <a className="hero-btn hero-btn-ghost" href="#menu">
            See the menu
            <ArrowDown size={18} strokeWidth={2.5} aria-hidden="true" />
          </a>
        </div>
        <a className="hero-call intro-ctas" data-intro href={telHref(0)} data-lead="call" data-lead-location="hero">
          <Phone size={16} strokeWidth={2.5} aria-hidden="true" />
          Or call <strong>{business.phonesDisplay[0]}</strong>
        </a>
      </div>

      <div className="hero-art" aria-hidden="true">
        <div className="hero-glow" />
        {shots.map(({ cls, item: it, sizes, priority }) => (
          <figure key={cls} className={`shot ${cls}`} data-intro>
            <div className="shot-img">
              <Image
                src={it.image}
                alt=""
                fill
                sizes={sizes}
                placeholder="blur"
                quality={75}
                {...(priority ? { preload: true, fetchPriority: 'high' as const } : {})}
              />
            </div>
            <figcaption className="shot-tag">
              <span>{it.name.replace(/ · .*$/, '')}</span>
              <strong>{formatPrice(it.price)}</strong>
            </figcaption>
          </figure>
        ))}
        <div className="hero-badge" data-intro>
          <svg viewBox="0 0 100 100">
            <defs>
              <path id="badge-ring" d="M50 50 m-37 0 a37 37 0 1 1 74 0 a37 37 0 1 1 -74 0" />
            </defs>
            {/* textLength = ring circumference (2π·37), so the phrase closes the circle exactly. */}
            <text textLength="232" lengthAdjust="spacing">
              <textPath href="#badge-ring" textLength="232" lengthAdjust="spacing">
                {'MADE TO ORDER · SERVED HOT · '}
              </textPath>
            </text>
          </svg>
          <span className="hero-badge-star">★</span>
        </div>
      </div>
    </section>
  );
}
