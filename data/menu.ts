import type { StaticImageData } from 'next/image';
import specialZinger from '@/assets/images/special-zinger.jpg';
import monsterFillet from '@/assets/images/monster-fillet.jpg';
import charcoalGrill from '@/assets/images/charcoal-grill.jpg';
import crispyPatty from '@/assets/images/chicken-crispy-patty.jpg';
import powerSmash from '@/assets/images/power-smash.jpg';
import pattyBurger from '@/assets/images/beef-patty-burger.jpg';
import grillWrap from '@/assets/images/grill-wrap.jpg';
import tortillaWrap from '@/assets/images/tortilla-wrap.jpg';
import crispyWrap from '@/assets/images/crispy-wrap.jpg';
import plainFries from '@/assets/images/plain-fries.jpg';
import pasta from '@/assets/images/pasta.jpg';
import crispyWings from '@/assets/images/crispy-wings.jpg';
import nuggets from '@/assets/images/chicken-nuggets.jpg';

export type MenuItem = {
  name: string;
  price: number;
  /** One-line description from the printed menu. */
  desc?: string;
  /** Item photo. Items without one show a flame placeholder. */
  image?: StaticImageData;
  /** Starred on the printed menu. */
  special?: boolean;
};
export type MenuCategory = {
  slug: string;
  name: string;
  items: MenuItem[];
  image: StaticImageData;
  alt: string;
};

/** Bump when prices change — drives "Menu updated" and JSON-LD dateModified. */
export const menuUpdated = '2026-12-02';

// Photos come from menu-pictures/. The pasta cover is still an Unsplash placeholder.
export const menu: MenuCategory[] = [
  {
    slug: 'chicken-burgers',
    name: 'Chicken Burgers',
    image: specialZinger,
    alt: 'FryIt Special Zinger: crispy chicken fillet, cheese and lettuce in a sesame bun',
    items: [
      { name: 'FryIt Special Zinger', price: 440, image: specialZinger, special: true },
      { name: 'Monster Fillet', price: 540, desc: 'Crispy fillet', image: monsterFillet },
      { name: 'Charcoal Grilled', price: 490, image: charcoalGrill },
      { name: 'Crispy Chicken Patty', price: 350, image: crispyPatty },
    ],
  },
  {
    slug: 'beef-burgers',
    name: 'Beef Burgers',
    image: powerSmash,
    alt: 'FryIt Power Smash: double smashed beef patties with melted cheese',
    items: [
      { name: 'FryIt Power Smash', price: 690, desc: 'Double smashed patty, cheese', image: powerSmash, special: true },
      { name: 'Patty Burger', price: 610, desc: 'Thick patty, onion, pickle', image: pattyBurger },
    ],
  },
  {
    slug: 'wraps',
    name: 'Wraps',
    image: grillWrap,
    alt: 'Grill Wrap: grilled chicken, yogurt mint sauce, lettuce and onion in a tortilla',
    items: [
      { name: 'Grill Wrap', price: 580, desc: 'Grilled chicken, yogurt mint', image: grillWrap },
      { name: 'Tortilla Wrap', price: 560, desc: 'Soft tortilla, salsa, cheese', image: tortillaWrap },
      { name: 'Crispy Wrap', price: 570, desc: 'Crunch strips, chipotle, slaw', image: crispyWrap },
    ],
  },
  {
    slug: 'fries',
    name: 'Fries',
    image: plainFries,
    alt: 'Golden fries in a red Fry It cup',
    items: [
      { name: 'Plain / Masala Fries', price: 210, desc: 'Salted, straight cut', image: plainFries },
      { name: 'Curly Fries', price: 320, desc: 'Spiced spiral cut' },
      { name: 'Crunchy Loaded', price: 490, desc: 'Cheese sauce, jalapeño, herbs' },
      { name: 'Grilled Loaded', price: 550 },
    ],
  },
  {
    slug: 'pasta',
    name: 'Pasta',
    image: pasta,
    alt: 'Creamy penne pasta in a bowl',
    items: [
      { name: 'FryIt Special Pasta', price: 690, desc: 'Alfredo, cream garlic sauce', special: true },
      { name: 'Penne Pasta', price: 660, desc: 'Penne, creamy sauce, chicken' },
    ],
  },
  {
    slug: 'wings',
    name: 'Wings & Tenders',
    image: crispyWings,
    alt: 'Crispy fried chicken wings with a garlic mayo dip',
    items: [
      { name: 'Crispy Wings · 6 pc', price: 450, image: crispyWings },
      { name: 'Crispy Wings · 12 pc', price: 850, image: crispyWings },
      { name: 'Chicken Nuggets · 6 pc', price: 350, image: nuggets },
      { name: 'Chicken Nuggets · 12 pc', price: 660, image: nuggets },
    ],
  },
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
export const fromPrice = (c: MenuCategory) => Math.min(...c.items.map((i) => i.price));

export const menuUpdatedLabel = new Date(menuUpdated + 'T00:00:00Z').toLocaleDateString('en-GB', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});
