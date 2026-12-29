'use client';

import Image, { type StaticImageData } from 'next/image';
import { useState } from 'react';
import { WhatsAppIcon } from './WhatsAppIcon';

export type AiExample = {
  label: string;
  ask: string;
  lines: { qty: number; name: string; image: StaticImageData; total: string }[];
  total: string;
};

/**
 * Example chat. The animation is all CSS and plays once when the section scrolls into view;
 * picking another example remounts the thread, which plays it again.
 */
export function AiChat({ examples }: { examples: AiExample[] }) {
  const [active, setActive] = useState(0);
  const { ask, lines, total } = examples[active];

  return (
    <>
      <div className="ai-chat" role="group" aria-label="Example chat" aria-live="polite">
        <div key={active} className="ai-thread">
          <p className="ai-ask">
            {ask.split(' ').map((word, i) => (
              <span key={i} style={{ '--i': i } as React.CSSProperties}>
                {word}{' '}
              </span>
            ))}
          </p>
          <div className="ai-answer">
            <div className="ai-typing" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <div className="ai-reply">
              <ul>
                {lines.map((l) => (
                  <li key={l.name} className="ai-line">
                    <Image src={l.image} alt="" width={56} height={56} sizes="56px" quality={75} />
                    <span className="ai-name">
                      {l.qty} × {l.name}
                    </span>
                    <span className="ai-price">{l.total}</span>
                  </li>
                ))}
              </ul>
              <p className="ai-total">
                <span>Total</span>
                <span>{total}</span>
              </p>
              <p className="ai-ready">
                <WhatsAppIcon size={20} /> Ready to send on WhatsApp
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="ai-picks" role="group" aria-label="Choose an example">
        {examples.map((e, i) => (
          <button key={e.label} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
            {e.label}
          </button>
        ))}
      </div>
    </>
  );
}
