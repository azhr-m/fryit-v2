import { business, fullAddress } from './business';
import { formatPrice, menu, type MenuCategory, type MenuItem } from './menu';

/**
 * Search landing pages under /menu/. Every price is looked up from `menu`, so a price
 * change updates the copy too, and renaming an item used here fails the build.
 */
export type MenuPage = {
  slug: string;
  /** Short name for links and breadcrumbs. */
  name: string;
  title: string;
  h1: string;
  description: string;
  /** Opening answer: what it is, where, and what it costs. */
  intro: string;
  categories: MenuCategory[];
  qa: { q: string; a: string }[];
};

const place = `${business.address.area}, ${business.address.city}`;
const [phone] = business.phonesDisplay;

const cat = (slug: string) => {
  const found = menu.find((c) => c.slug === slug);
  if (!found) throw new Error(`menuPages: category "${slug}" missing`);
  return found;
};
export const item = (name: string): MenuItem => {
  const found = menu.flatMap((c) => c.items).find((i) => i.name === name);
  if (!found) throw new Error(`menuPages: menu item "${name}" missing`);
  return found;
};
export const price = (name: string) => formatPrice(item(name).price);

const range = (categories: MenuCategory[]) => {
  const prices = categories.flatMap((c) => c.items.map((i) => i.price));
  return { min: formatPrice(Math.min(...prices)), max: formatPrice(Math.max(...prices)), count: prices.length };
};

/** What one 12-piece box saves over two 6-piece boxes. */
const boxSaving = (name: string) => {
  const saving = 2 * item(`${name} · 6 pc`).price - item(`${name} · 12 pc`).price;
  return saving > 0 ? `, ${formatPrice(saving)} less than two 6-piece boxes` : '';
};

const burgers = [cat('chicken-burgers'), cat('beef-burgers')];
const wraps = [cat('wraps')];
const fries = [cat('fries')];
const pasta = [cat('pasta')];
const wings = [cat('wings')];

const howToOrder = (what: string) => ({
  q: `How do I order ${what} from Fry It?`,
  a: `Call or WhatsApp ${phone}. You can collect from ${fullAddress}, or ask for delivery when you order.`,
});

export const menuPages: MenuPage[] = [
  {
    slug: 'burgers',
    name: 'Burgers',
    title: `Burgers in ${place} | Fry It`,
    h1: `Burgers in ${place}`,
    description: `Zinger, charcoal grilled and smash burgers from ${range(burgers).min} at Fry It, ${place}. See every price and order on call or WhatsApp.`,
    intro: `Fry It makes ${range(burgers).count} burgers at ${fullAddress}: ${burgers[0].items.length} chicken and ${burgers[1].items.length} beef. Prices run from ${range(burgers).min} to ${range(burgers).max}. The specials are the FryIt Special Zinger at ${price('FryIt Special Zinger')} and the FryIt Power Smash at ${price('FryIt Power Smash')}.`,
    categories: burgers,
    qa: [
      {
        q: 'How much is a zinger burger at Fry It?',
        a: `The FryIt Special Zinger is ${price('FryIt Special Zinger')}. It has a crispy chicken fillet, cheese and lettuce in a sesame bun. The Monster Fillet, also made with a crispy fillet, is ${price('Monster Fillet')}.`,
      },
      {
        q: 'Does Fry It have beef burgers?',
        a: `Yes. The FryIt Power Smash (${price('FryIt Power Smash')}) is a double smashed patty with cheese. The Patty Burger (${price('Patty Burger')}) is a thick patty with onion and pickle.`,
      },
      {
        q: 'Is there a grilled chicken burger?',
        a: `Yes. The Charcoal Grilled chicken burger is ${price('Charcoal Grilled')}.`,
      },
      howToOrder('burgers'),
    ],
  },
  {
    slug: 'wraps',
    name: 'Wraps',
    title: `Wraps in ${place} | Fry It`,
    h1: `Wraps in ${place}`,
    description: `Grill, tortilla and crispy wraps from ${range(wraps).min} at Fry It, ${place}. See what's in each one and order on call or WhatsApp.`,
    intro: `Fry It makes ${range(wraps).count} wraps at ${fullAddress}, priced from ${range(wraps).min} to ${range(wraps).max}. Choose grilled chicken with yogurt mint, salsa and cheese in a soft tortilla, or crunch strips with chipotle and slaw.`,
    categories: wraps,
    qa: [
      {
        q: 'What is the difference between the Fry It wraps?',
        a: `The Grill Wrap (${price('Grill Wrap')}) has grilled chicken and yogurt mint. The Tortilla Wrap (${price('Tortilla Wrap')}) has salsa and cheese in a soft tortilla. The Crispy Wrap (${price('Crispy Wrap')}) has crunch strips, chipotle and slaw.`,
      },
      howToOrder('wraps'),
    ],
  },
  {
    slug: 'fries',
    name: 'Fries',
    title: `Loaded & Masala Fries in ${place} | Fry It`,
    h1: `Fries in ${place}`,
    description: `Plain, masala, curly and loaded fries from ${range(fries).min} at Fry It, ${place}. See every price and order on call or WhatsApp.`,
    intro: `Fry It serves plain, masala, curly and loaded fries at ${fullAddress}. Prices run from ${range(fries).min} to ${range(fries).max}. Plain and masala fries are ${price('Plain / Masala Fries')}, and loaded fries start at ${price('Crunchy Loaded')}.`,
    categories: fries,
    qa: [
      {
        q: 'Does Fry It have loaded fries?',
        a: `Yes. Crunchy Loaded (${price('Crunchy Loaded')}) comes with cheese sauce, jalapeño and herbs. Grilled Loaded is ${price('Grilled Loaded')}.`,
      },
      {
        q: 'How much are masala fries and curly fries?',
        a: `Plain or masala fries are ${price('Plain / Masala Fries')} and straight cut. Curly fries are ${price('Curly Fries')}, with a spiced spiral cut.`,
      },
      howToOrder('fries'),
    ],
  },
  {
    slug: 'pasta',
    name: 'Pasta',
    title: `Pasta in ${place} | Fry It`,
    h1: `Pasta in ${place}`,
    description: `Alfredo pasta and creamy chicken penne from ${range(pasta).min} at Fry It, ${place}. See prices and order on call or WhatsApp.`,
    intro: `Fry It serves creamy pasta at ${fullAddress}. The FryIt Special Pasta, an Alfredo in cream garlic sauce, is ${price('FryIt Special Pasta')}. The Penne Pasta with chicken is ${price('Penne Pasta')}.`,
    categories: pasta,
    qa: [
      {
        q: 'Does Fry It serve Alfredo pasta?',
        a: `Yes. The FryIt Special Pasta is an Alfredo with a cream garlic sauce, at ${price('FryIt Special Pasta')}.`,
      },
      {
        q: 'Which pasta has chicken?',
        a: `The Penne Pasta (${price('Penne Pasta')}) is penne in a creamy sauce with chicken.`,
      },
      howToOrder('pasta'),
    ],
  },
  {
    slug: 'wings',
    name: 'Wings',
    title: `Wings & Nuggets in ${place} | Fry It`,
    h1: `Wings & nuggets in ${place}`,
    description: `Crispy chicken wings and nuggets in 6 or 12 pieces, from ${range(wings).min} at Fry It, ${place}. See prices and order on call or WhatsApp.`,
    intro: `Fry It sells crispy chicken wings and chicken nuggets in 6 or 12 pieces at ${fullAddress}. Wings are ${price('Crispy Wings · 6 pc')} for 6 and ${price('Crispy Wings · 12 pc')} for 12. Nuggets are ${price('Chicken Nuggets · 6 pc')} for 6 and ${price('Chicken Nuggets · 12 pc')} for 12.`,
    categories: wings,
    qa: [
      {
        q: 'How much are 12 wings at Fry It?',
        a: `12 Crispy Wings cost ${price('Crispy Wings · 12 pc')}${boxSaving('Crispy Wings')}.`,
      },
      {
        q: 'How much are 12 chicken nuggets?',
        a: `12 Chicken Nuggets cost ${price('Chicken Nuggets · 12 pc')}${boxSaving('Chicken Nuggets')}.`,
      },
      howToOrder('wings or nuggets'),
    ],
  },
];

export const menuPagePath = (page: MenuPage) => `/menu/${page.slug}/`;

/** The landing page that covers a menu category, e.g. beef-burgers -> burgers. */
export const pageForCategory = (categorySlug: string) => {
  const found = menuPages.find((p) => p.categories.some((c) => c.slug === categorySlug));
  if (!found) throw new Error(`menuPages: no page covers category "${categorySlug}"`);
  return found;
};
