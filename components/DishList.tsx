import Image from 'next/image';
import { Star } from 'lucide-react';
import { formatPrice, type MenuCategory } from '@/data/menu';
import { cartKey } from '@/lib/cartKey';
import { whatsappItemUrl } from '@/lib/whatsapp';
import { AddToCart } from './AddToCart';
import { Flame } from './Logo';

type Props = {
  category: MenuCategory;
  /** Load the first photo straight away, for lists that open near the top of a page. */
  eagerFirst?: boolean;
};

/** A category's items with photo, description and price. Each row has an Add-to-cart control. */
export function DishList({ category, eagerFirst = false }: Props) {
  return (
    <ul className="sheet-list">
      {category.items.map((item, i) => (
        <li key={item.name}>
          <div className="dish">
            <span className="dish-thumb">
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="88px"
                  quality={70}
                  loading={eagerFirst && i === 0 ? 'eager' : 'lazy'}
                />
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
            <span className="dish-buy">
              <data className="item-price" value={item.price}>
                {formatPrice(item.price)}
              </data>
              <AddToCart
                itemKey={cartKey(category.slug, item.name)}
                name={item.name}
                fallbackHref={whatsappItemUrl(item.name, category.name, item.price)}
              />
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
