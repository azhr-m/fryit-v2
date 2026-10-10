import Image from 'next/image';
import { formatPrice, type MenuCategory } from '@/data/menu';
import { whatsappItemUrl } from '@/lib/whatsapp';

export function MenuCard({ category }: { category: MenuCategory }) {
  const headingId = `cat-${category.slug}`;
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
            {category.name}
          </h3>
          <span className="card-count">{category.items.length} items</span>
        </div>
        <ul>
          {category.items.map((item) => (
            <li key={item.name}>
              <a
                className="item-row"
                href={whatsappItemUrl(item.name, category.name, item.price)}
                target="_blank"
                rel="noopener"
                data-lead="whatsapp"
                data-lead-location={`menu:${category.slug}`}
              >
                <span className="item-name">{item.name}</span>
                <data className="item-price" value={item.price}>
                  {formatPrice(item.price)}
                </data>
                <span className="sr-only"> (order on WhatsApp)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
