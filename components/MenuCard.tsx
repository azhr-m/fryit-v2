'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { ArrowRight, Star, X } from 'lucide-react';
import { formatPrice, fromPrice, type MenuCategory } from '@/data/menu';
import { whatsappItemUrl } from '@/lib/whatsapp';
import { Flame } from './Logo';

/**
 * Category card. Clicking it opens a modal <dialog> listing the category's items with photos.
 * The list is server-rendered inside the dialog, so it stays in the HTML for search engines,
 * and without JS it shows inline under the card (see `html:not(.js) .sheet` in globals.css).
 */
export function MenuCard({ category }: { category: MenuCategory }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingId = `cat-${category.slug}`;
  const sheetId = `sheet-${category.slug}`;
  const count = `${category.items.length} items`;

  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  return (
    <article className="card" aria-labelledby={headingId}>
      <div className="card-media">
        <div className="card-zoom">
          <Image
            src={category.image}
            alt={category.alt}
            fill
            sizes="(max-width: 720px) calc(100vw - 48px), (max-width: 1100px) 50vw, 400px"
            placeholder="blur"
            quality={70}
          />
        </div>
      </div>
      <div className="card-body">
        <div className="card-head">
          <h3 id={headingId} className="card-title">
            <button
              type="button"
              className="card-open"
              onClick={open}
              aria-haspopup="dialog"
              aria-controls={sheetId}
            >
              {category.name}
            </button>
          </h3>
          <span className="card-count">{count}</span>
        </div>
        <div className="card-foot">
          <span className="card-from">
            From <strong>{formatPrice(fromPrice(category))}</strong>
          </span>
          <span className="card-cta" aria-hidden="true">
            View items <ArrowRight size={18} strokeWidth={2.5} />
          </span>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        id={sheetId}
        className="sheet"
        aria-labelledby={`${sheetId}-title`}
        // A click on the dialog element itself (not its content) is a backdrop click.
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="sheet-inner">
          <div className="sheet-head">
            <div>
              <h4 id={`${sheetId}-title`} className="sheet-title">
                {category.name}
              </h4>
              <span className="card-count">{count}</span>
            </div>
            <button type="button" className="sheet-close" onClick={close} aria-label={`Close ${category.name}`}>
              <X size={22} strokeWidth={2.5} aria-hidden="true" />
            </button>
          </div>
          <ul className="sheet-list">
            {category.items.map((item) => (
              <li key={item.name}>
                <a
                  className="dish"
                  href={whatsappItemUrl(item.name, category.name, item.price)}
                  target="_blank"
                  rel="noopener"
                  data-lead="whatsapp"
                  data-lead-location={`menu:${category.slug}`}
                >
                  <span className="dish-thumb">
                    {item.image ? (
                      <Image src={item.image} alt="" fill sizes="88px" quality={70} />
                    ) : (
                      <Flame width={28} height={35} />
                    )}
                  </span>
                  <span className="dish-text">
                    <span className="dish-name">
                      {item.name}
                      {item.special && (
                        <span className="dish-star" title="Fry It special">
                          <Star size={12} strokeWidth={0} fill="currentColor" aria-hidden="true" />
                          <span className="sr-only"> (Fry It special)</span>
                        </span>
                      )}
                    </span>
                    {item.desc && <span className="dish-desc">{item.desc}</span>}
                  </span>
                  <data className="item-price" value={item.price}>
                    {formatPrice(item.price)}
                  </data>
                  <span className="sr-only"> (order on WhatsApp)</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="sheet-note">Tap an item to order it on WhatsApp.</p>
        </div>
      </dialog>
    </article>
  );
}
