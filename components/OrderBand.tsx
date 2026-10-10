'use client';

import Image from 'next/image';
import { useRef } from 'react';
import bandImg from '@/assets/images/band.jpg';
import { business, telHref } from '@/data/business';
import { whatsappUrl } from '@/lib/whatsapp';
import { clamp01, easeInOutQuad, useScrollProgress } from './motion/useScrollProgress';
import { WhatsAppIcon } from './WhatsAppIcon';

export function OrderBand() {
  const clipRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  const sectionRef = useScrollProgress<HTMLElement>((raw, reduced) => {
    const clip = clipRef.current;
    const text = textRef.current;
    if (!clip || !text) return;
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    const p = reduced ? 1 : easeInOutQuad(raw);
    const e = 1 - p;
    clip.style.clipPath = `inset(${vh * 0.12 * e}px ${vw * 0.08 * e}px ${vh * 0.12 * e}px ${vw * 0.08 * e}px round ${40 * e}px)`;
    const t = clamp01((p - 0.55) / 0.4);
    text.style.opacity = String(t);
    text.style.translate = `0 ${(1 - t) * 28}px`;
    text.style.visibility = t === 0 ? 'hidden' : '';
  });

  return (
    <section id="order" ref={sectionRef} className="band" aria-labelledby="band-title">
      <div className="band-stage">
        <div ref={clipRef} className="band-clip">
          <Image
            src={bandImg}
            alt="Hot fries packed in a takeaway box, ready for pickup or delivery"
            fill
            sizes="100vw"
            placeholder="blur"
            quality={65}
          />
          <div className="band-shade" />
          <div ref={textRef} className="band-text">
            <span className="pill">{business.service}</span>
            <h2 id="band-title">Order on Call or WhatsApp</h2>
            <div className="band-phones">
              {business.phones.map((_, i) => (
                <a key={i} href={telHref(i)} data-lead="call" data-lead-location="band">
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
              <WhatsAppIcon size={20} /> WhatsApp us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
