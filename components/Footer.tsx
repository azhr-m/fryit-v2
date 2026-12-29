import { MapPin, Navigation, Phone } from 'lucide-react';
import { business, directionsUrl, fullAddress, siteUrl, telHref } from '@/data/business';
import { menuPagePath, menuPages } from '@/data/menuPages';
import { Logo } from './Logo';
import { MapEmbed } from './MapEmbed';

const domain = new URL(siteUrl).host;

/** `home={false}` points the logo back to the homepage. */
export function Footer({ home = true }: { home?: boolean }) {
  const { street, area, city } = business.address;
  return (
    <footer id="visit" className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <a href={home ? '#top' : '/'} className="logo" aria-label={home ? 'Fry It, back to top' : 'Fry It, home'}>
            <Logo flame={{ width: 29, height: 36 }} />
          </a>
          <nav className="footer-cuisines" aria-label="Menu categories">
            <a href="/menu/">Full menu</a>
            {menuPages.map((p) => (
              <a key={p.slug} href={menuPagePath(p)}>
                {p.name}
              </a>
            ))}
            <a href="/guides/">Guides</a>
            <a href="/guides/order-with-chatgpt-or-claude/">Order with AI</a>
          </nav>
        </div>

        <div className="footer-col">
          <span className="footer-icon" aria-hidden="true">
            <MapPin size={28} color="#ffffff" strokeWidth={2.75} />
          </span>
          <address className="footer-col-body">
            <div className="footer-label">Visit</div>
            <div className="footer-big">
              {street}
              <br />
              {area}, {city}
            </div>
            <a
              className="footer-link"
              href={directionsUrl}
              target="_blank"
              rel="noopener"
              data-lead="directions"
              data-lead-location="footer"
            >
              <Navigation size={16} strokeWidth={2.75} aria-hidden="true" /> Get directions
            </a>
          </address>
        </div>

        <div className="footer-col">
          <span className="footer-icon" aria-hidden="true">
            <Phone size={28} color="#ffffff" strokeWidth={2.75} />
          </span>
          <div className="footer-col-body">
            <div className="footer-label">Order on Call or WhatsApp</div>
            {business.phones.map((_, i) => (
              <a key={i} className="footer-big" href={telHref(i)} data-lead="call" data-lead-location="footer">
                {business.phonesDisplay[i]}
              </a>
            ))}
          </div>
        </div>
      </div>

      <MapEmbed title={`Map: ${business.name}, ${fullAddress}`} />

      <div className="footer-bottom">
        <span>© 2026 Fry It · Takeaway &amp; Delivery</span>
        <a href={`https://scorebadge.com/site/${domain}`} target="_blank" rel="noopener">
          {/* Remote SVG that updates after each scorebadge scan, so it skips next/image. */}
          <img
            src={`https://scorebadge.com/badge/${domain}.svg?theme=dark`}
            alt={`${domain} website score on scorebadge`}
            width={180}
            height={22}
            loading="lazy"
          />
        </a>
      </div>
    </footer>
  );
}
