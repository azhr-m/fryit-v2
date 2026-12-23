'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { ArrowRight, ShoppingBag, X } from 'lucide-react';
import { formatPrice, fromPrice, type MenuCategory } from '@/data/menu';
import { openCart, useCart } from '@/lib/cart';
import { DishList } from './DishList';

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
  const cart = useCart();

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
          <DishList category={category} />
          <p className="sheet-note">Add items to your cart, then check out once on WhatsApp.</p>
          {cart.count > 0 && (
            <div className="sheet-cart">
              <button
                type="button"
                className="cart-fab"
                onClick={() => {
                  close();
                  openCart();
                }}
              >
                <ShoppingBag size={20} strokeWidth={2.5} aria-hidden="true" />
                View cart
                <span className="cart-fab-meta">
                  {cart.count} {cart.count === 1 ? 'item' : 'items'} · {formatPrice(cart.total)}
                </span>
              </button>
            </div>
          )}
        </div>
      </dialog>
    </article>
  );
}
