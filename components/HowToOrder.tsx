'use client';

import { useRef } from 'react';
import { business, telHref } from '@/data/business';
import { useScrollProgress } from './motion/useScrollProgress';

export function HowToOrder() {
  const stepsRef = useRef<HTMLDivElement>(null);

  const sectionRef = useScrollProgress<HTMLElement>((raw, reduced) => {
    const steps = stepsRef.current;
    if (!steps) return;
    const p = reduced ? 1 : raw;
    const items = steps.querySelectorAll<HTMLElement>('.step');
    const dots = steps.querySelectorAll<HTMLElement>('.step-dot');

    // Vertical layout: the track runs from the first dot's centre to the last one's.
    const vertical = window.matchMedia('(max-width: 767.98px)').matches;
    let trackLen = '';
    if (vertical && dots.length > 1) {
      const first = dots[0].getBoundingClientRect();
      const last = dots[dots.length - 1].getBoundingClientRect();
      trackLen = `${last.top - first.top}px`;
    }

    steps.style.setProperty('--p', p.toFixed(4));
    steps.style.setProperty('--track-len', trackLen || null);
    const n = items.length;
    items.forEach((el, i) => {
      el.toggleAttribute('data-on', p >= i / (n - 1) - 0.001);
    });
  });

  const [p1, p2] = business.phonesDisplay;

  return (
    <section id="how" ref={sectionRef} className="how" aria-labelledby="how-title">
      <div className="how-stage">
        <div className="section-head">
          <div className="eyebrow eyebrow--dark">How to order</div>
          <h2 id="how-title" className="h2">
            Three steps to your food
          </h2>
        </div>
        <div ref={stepsRef} className="steps">
          <div className="steps-track" aria-hidden="true">
            <div className="steps-line" />
          </div>
          <ol className="steps-list">
            <li className="step" data-on="">
              <div className="step-dot" aria-hidden="true">
                1
              </div>
              <h3 className="step-title">Call or WhatsApp</h3>
              <p className="step-text">
                <a href={telHref(0)} data-lead="call" data-lead-location="how">
                  {p1}
                </a>
                <br />
                <a href={telHref(1)} data-lead="call" data-lead-location="how">
                  {p2}
                </a>
              </p>
            </li>
            <li className="step" data-on="">
              <div className="step-dot" aria-hidden="true">
                2
              </div>
              <h3 className="step-title">We fry it</h3>
              <p className="step-text">Cooked to order in our kitchen.</p>
            </li>
            <li className="step" data-on="">
              <div className="step-dot" aria-hidden="true">
                3
              </div>
              <h3 className="step-title">Pick up or delivery</h3>
              <p className="step-text">
                Collect from {business.address.street}, {business.address.area}, or we bring it to you.
              </p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
