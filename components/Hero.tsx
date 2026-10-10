'use client';

import Image from 'next/image';
import { useRef } from 'react';
import heroImg from '@/assets/images/hero.jpg';
import { business } from '@/data/business';
import { Flame } from './Logo';
import { clamp01, easeInOutQuad, useScrollProgress } from './motion/useScrollProgress';

export function Hero() {
  const headRef = useRef<HTMLDivElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);

  const sectionRef = useScrollProgress<HTMLElement>((raw, reduced) => {
    const head = headRef.current;
    const clip = clipRef.current;
    if (!head || !clip) return;
    const vh = window.innerHeight;
    const side0 = Math.min(56, window.innerWidth * 0.05);
    // Reduced motion: hold the readable start state (text + inset photo), no scroll theatre.
    const p = reduced ? 0 : easeInOutQuad(raw);
    const e = 1 - p;
    const top0 = Math.min(head.offsetTop + head.offsetHeight + 32, vh - 160);
    clip.style.clipPath = `inset(${top0 * e}px ${side0 * e}px ${40 * e}px ${side0 * e}px round ${36 * e}px)`;
    head.style.opacity = String(clamp01(1 - p * 1.6));
    head.style.translate = `0 ${-p * 90}px`;
  });

  return (
    <section id="top" ref={sectionRef} className="hero" aria-labelledby="hero-title">
      <div className="hero-stage">
        <div ref={headRef} className="hero-head">
          <div className="hero-brand" aria-hidden="true">
            <span className="logo-coin intro-coin" data-intro>
              <Flame width="46%" height="58%" intro />
            </span>
            <span className="logo-word intro-word" data-intro>
              Fry It
            </span>
          </div>
          <h1 id="hero-title" className="intro-h1" data-intro>
            Hot, fast,
            <br />
            handed over.
            <span className="sr-only">
              {' '}
              Fry It: burgers, wraps, fries, pasta and wings in Satellite Town, Gujranwala.
            </span>
          </h1>
          <div className="hero-sub intro-sub" data-intro>
            <span className="pill">{business.service}</span>
            <span className="hero-cuisines">{business.cuisines.join(' · ')}</span>
          </div>
        </div>
        <div ref={clipRef} className="hero-clip">
          <Image
            src={heroImg}
            alt="Juicy burger and golden fries on a dark background at Fry It, Satellite Town, Gujranwala"
            fill
            sizes="100vw"
            placeholder="blur"
            preload
            fetchPriority="high"
            quality={70}
          />
        </div>
      </div>
    </section>
  );
}
