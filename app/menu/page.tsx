import { MenuPageShell } from '@/components/MenuPageShell';
import { fullAddress } from '@/data/business';
import { formatPrice, menu, menuStats } from '@/data/menu';
import { menuJsonLd, toJsonLd } from '@/lib/jsonld';
import { pageMetadata } from '@/lib/metadata';

export const dynamic = 'force-static';

const title = 'Fry It Menu & Prices | Satellite Town, Gujranwala';
const description = `The full Fry It menu with prices: burgers, wraps, fries, pasta and wings from ${formatPrice(menuStats.minPrice)} in Satellite Town, Gujranwala. Order on call or WhatsApp.`;

export const metadata = pageMetadata({ title, description, path: '/menu/' });

export default function MenuIndex() {
  return (
    <>
      <MenuPageShell
        h1="Fry It menu and prices"
        intro={`The Fry It menu has ${menuStats.items} items in ${menuStats.categories} categories, from ${formatPrice(menuStats.minPrice)} to ${formatPrice(menuStats.maxPrice)}. Everything is made to order at ${fullAddress}, for takeaway and delivery.`}
        categories={menu}
      >
        <p className="menu-note">
          Prefer paper? <a href="/menu/fryit-menu.pdf">Download the printed menu (PDF)</a>.
        </p>
      </MenuPageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(menuJsonLd({ title, description })) }}
      />
    </>
  );
}
