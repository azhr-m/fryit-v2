'use client';

import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { formatPrice } from '@/data/menu';
import { addOne, checkoutUrl, clearCart, onOpenCart, openCart, removeOne, useCart } from '@/lib/cart';
import { WhatsAppIcon } from './WhatsAppIcon';

const itemsLabel = (n: number) => `${n} ${n === 1 ? 'item' : 'items'}`;

/**
 * The cart: a floating "View cart" button (desktop; phones use the order bar) and the cart dialog
 * with quantities, total, an optional note and one WhatsApp checkout for the whole order.
 */
export function Cart() {
  const cart = useCart();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [note, setNote] = useState('');

  const close = () => dialogRef.current?.close();

  useEffect(
    () =>
      onOpenCart(() => {
        const d = dialogRef.current;
        if (d && !d.open) d.showModal();
      }),
    [],
  );

  // Close the dialog once the last item is removed.
  useEffect(() => {
    if (!cart.count) close();
  }, [cart.count]);

  return (
    <>
      {cart.count > 0 && (
        <button type="button" className="cart-fab" onClick={openCart}>
          <ShoppingBag size={20} strokeWidth={2.5} aria-hidden="true" />
          View cart
          <span className="cart-fab-meta">
            {itemsLabel(cart.count)} · {formatPrice(cart.total)}
          </span>
        </button>
      )}

      <dialog
        ref={dialogRef}
        className="sheet cart"
        aria-labelledby="cart-title"
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="sheet-inner">
          <div className="sheet-head">
            <div>
              <h2 id="cart-title" className="sheet-title">
                Your order
              </h2>
              <span className="card-count">{itemsLabel(cart.count)}</span>
            </div>
            <button type="button" className="sheet-close" onClick={close} aria-label="Close cart">
              <X size={22} strokeWidth={2.5} aria-hidden="true" />
            </button>
          </div>

          <ul className="cart-lines">
            {cart.lines.map((l) => (
              <li key={l.key} className="cart-line">
                <div className="cart-line-text">
                  <span className="cart-line-name">{l.name}</span>
                  <span className="cart-line-sub">
                    {l.category} · {formatPrice(l.price)} each
                  </span>
                </div>
                <div className="stepper" role="group" aria-label={`${l.name} quantity`}>
                  <button type="button" onClick={() => removeOne(l.key)} aria-label={`Remove one ${l.name}`}>
                    <Minus size={16} strokeWidth={3} aria-hidden="true" />
                  </button>
                  <output aria-live="polite">{l.qty}</output>
                  <button type="button" onClick={() => addOne(l.key)} aria-label={`Add one more ${l.name}`}>
                    <Plus size={16} strokeWidth={3} aria-hidden="true" />
                  </button>
                </div>
                <span className="cart-line-total">{formatPrice(l.qty * l.price)}</span>
              </li>
            ))}
          </ul>

          <label className="cart-note">
            <span>Delivery address or notes (optional)</span>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. House 12, Block B · extra mayo"
              maxLength={300}
            />
          </label>

          <div className="cart-foot">
            <div className="cart-total">
              <span>Total</span>
              <strong>{formatPrice(cart.total)}</strong>
            </div>
            <a
              className="cart-checkout"
              // GA4 records outbound link URLs, so the note (often a home address) is only added on click.
              href={checkoutUrl(cart, '')}
              onClick={(e) => {
                if (!note.trim()) return;
                e.preventDefault();
                window.open(checkoutUrl(cart, note), '_blank', 'noopener');
              }}
              target="_blank"
              rel="noopener"
              data-lead="whatsapp"
              data-lead-location="cart"
            >
              <WhatsAppIcon size={22} />
              Checkout on WhatsApp
            </a>
            <button type="button" className="cart-clear" onClick={clearCart}>
              <Trash2 size={16} strokeWidth={2.5} aria-hidden="true" />
              Clear cart
            </button>
            <p className="cart-hint">
              Opens WhatsApp with your order typed out. Just press send and we&apos;ll confirm.
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
