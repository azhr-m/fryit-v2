import type { StaticImageData } from 'next/image';
import chicken from '@/assets/images/chicken.jpg';
import hero from '@/assets/images/hero.jpg';
import wraps from '@/assets/images/wraps.jpg';
import fries from '@/assets/images/fries.jpg';
import pasta from '@/assets/images/pasta.jpg';
import wings from '@/assets/images/wings.jpg';

export type MenuItem = { name: string; price: number };
export type MenuCategory = {
  slug: string;
  name: string;
  items: MenuItem[];
  image: StaticImageData;
  alt: string;
};

/** Bump when prices change — drives "Menu updated" and JSON-LD dateModified. */
export const menuUpdated = '2026-10-11';

const cat = (
  slug: string,
  name: string,
  items: [string, number][],
  image: StaticImageData,
  alt: string,
): MenuCategory => ({ slug, name, items: items.map(([n, price]) => ({ name: n, price })), image, alt });

// Photos are Unsplash placeholders — replace with Fry It's own photography before launch.
export const menu: MenuCategory[] = [
  cat(
    'chicken-burgers',
    'Chicken Burgers',
    [
      ['Zinger', 490],
      ['Fillet', 450],
      ['Grill', 520],
    ],
    chicken,
    'Crispy zinger chicken burger at Fry It, Satellite Town, Gujranwala',
  ),
  cat(
    'beef-burgers',
    'Beef Burgers',
    [
      ['Smash', 590],
      ['Patty', 540],
      ['Classic', 510],
    ],
    hero,
    'Beef smash burger with fries on a dark background',
  ),
  cat(
    'wraps',
    'Wraps',
    [
      ['Grill Wrap', 470],
      ['Tortilla Wrap', 430],
      ['Crispy Wrap', 450],
    ],
    wraps,
    'Grilled chicken tortilla wrap cut in half',
  ),
  cat(
    'fries',
    'Fries',
    [
      ['Plain', 160],
      ['Curly', 260],
      ['Loaded', 410],
    ],
    fries,
    'Golden fries in a takeaway box',
  ),
  cat(
    'pasta',
    'Pasta',
    [
      ['Alfredo', 560],
      ['Penne', 520],
      ['Red Sauce', 490],
    ],
    pasta,
    'Creamy penne pasta in a bowl',
  ),
  cat(
    'wings',
    'Wings',
    [
      ['Crispy · 6 pc', 450],
      ['Honey · 6 pc', 490],
    ],
    wings,
    'Six crispy chicken wings with dipping sauce',
  ),
];

const allPrices = menu.flatMap((c) => c.items.map((i) => i.price));

export const menuStats = {
  categories: menu.length,
  items: allPrices.length,
  minPrice: Math.min(...allPrices),
  maxPrice: Math.max(...allPrices),
};

export const formatPrice = (p: number) => `Rs ${p}`;
export const priceRange = `${formatPrice(menuStats.minPrice)} – ${formatPrice(menuStats.maxPrice)}`;

export const menuUpdatedLabel = new Date(menuUpdated + 'T00:00:00Z').toLocaleDateString('en-GB', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});
