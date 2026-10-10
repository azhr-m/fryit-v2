'use client';

import { useEffect, useRef, useState } from 'react';
import { mapEmbedUrl } from '@/data/business';

/** Google Map that only loads once it's near the viewport (or on tap). */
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
        <iframe
          src={mapEmbedUrl}
          title={title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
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
