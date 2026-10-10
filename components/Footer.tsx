import { MapPin, Navigation, Phone } from 'lucide-react';
import { business, directionsUrl, fullAddress, telHref } from '@/data/business';
import { Logo } from './Logo';
import { MapEmbed } from './MapEmbed';

export function Footer() {
  const { street, area, city } = business.address;
  return (
    <footer id="visit" className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <a href="#top" className="logo" aria-label="Fry It, back to top">
            <Logo flame={{ width: 29, height: 36 }} />
          </a>
          <div className="footer-cuisines">
            Burgers · Wraps · Fries
            <br />
            Pasta · Wings
          </div>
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

      <div className="footer-bottom">© 2026 Fry It · Takeaway &amp; Delivery</div>
    </footer>
  );
}
