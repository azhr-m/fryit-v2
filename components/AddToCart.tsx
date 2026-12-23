'use client';

import { Minus, Plus } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { addOne, removeOne, useCart } from '@/lib/cart';

type Props = {
  itemKey: string;
  name: string;
  /** Where the link goes without JS: a one-item WhatsApp order. */
  fallbackHref: string;
};

/** "Add" button that turns into a − qty + stepper once the item is in the cart. */
export function AddToCart({ itemKey, name, fallbackHref }: Props) {
  const qty = useCart().lines.find((l) => l.key === itemKey)?.qty ?? 0;
  // Keep keyboard focus on the control when "Add" swaps for the stepper and back.
  const refocus = useRef<'plus' | 'add' | null>(null);
  const plusRef = useRef<HTMLButtonElement>(null);
  const addRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (refocus.current === 'plus') plusRef.current?.focus();
    if (refocus.current === 'add') addRef.current?.focus();
    refocus.current = null;
  }, [qty]);

  if (!qty) {
    return (
      // A real link so the row still orders on WhatsApp before JS loads (or without it).
      <a
        ref={addRef}
        className="add-btn"
        href={fallbackHref}
        target="_blank"
        rel="noopener"
        aria-label={`Add ${name} to cart`}
        onClick={(e) => {
          e.preventDefault();
          refocus.current = 'plus';
          addOne(itemKey);
        }}
      >
        <Plus size={16} strokeWidth={3} aria-hidden="true" />
        Add
      </a>
    );
  }

  return (
    <div className="stepper" role="group" aria-label={`${name} quantity`}>
      <button
        type="button"
        onClick={() => {
          if (qty === 1) refocus.current = 'add';
          removeOne(itemKey);
        }}
        aria-label={`Remove one ${name}`}
      >
        <Minus size={16} strokeWidth={3} aria-hidden="true" />
      </button>
      <output aria-live="polite">{qty}</output>
      <button ref={plusRef} type="button" onClick={() => addOne(itemKey)} aria-label={`Add one more ${name}`}>
        <Plus size={16} strokeWidth={3} aria-hidden="true" />
      </button>
    </div>
  );
}
