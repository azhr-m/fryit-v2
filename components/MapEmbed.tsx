'use client';

import { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import { directionsUrl, mapEmbedUrl } from '@/data/business';

/**
 * Google Map that only loads once it's near the viewport (or on tap).
 * On touch screens the iframe ignores gestures (a swipe would pan the map instead of
 * scrolling the page) and a full-size link opens Google Maps instead. See `.map-touch` CSS.
 */
export function MapEmbed({ title }: { title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || load) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: '200px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [load]);

  return (
    <div ref={ref} className="footer-map">
      {load ? (
        <>
          <iframe
            src={mapEmbedUrl}
            title={title}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <a
            className="map-touch"
            href={directionsUrl}
            target="_blank"
            rel="noopener"
            data-lead="directions"
            data-lead-location="footer-map"
          >
            <span className="map-touch-chip">
              <MapPin size={16} strokeWidth={2.75} aria-hidden="true" />
              Open in Google Maps
            </span>
          </a>
        </>
      ) : (
        <div className="footer-map-placeholder">
          <span>{title}</span>
          <button type="button" onClick={() => setLoad(true)}>
            Show map
          </button>
        </div>
      )}
    </div>
  );
}
