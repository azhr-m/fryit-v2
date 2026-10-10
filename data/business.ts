/**
 * Single source of truth for business facts. Feeds the page, JSON-LD,
 * llms.txt and menu.json. Values marked `null` are still to be confirmed
 * with the client before launch — don't invent them.
 */
export const business = {
  name: 'Fry It',
  tagline: 'Hot, fast, handed over.',
  service: 'Takeaway & Delivery',
  cuisines: ['Burgers', 'Wraps', 'Fries', 'Pasta', 'Wings'],
  address: {
    street: '204-C Main Market',
    area: 'Satellite Town',
    city: 'Gujranwala',
    region: 'Punjab',
    regionCode: 'PK-PB',
    country: 'PK',
  },
  phones: ['+923003646405', '+923111146405'],
  phonesDisplay: ['0300 - 36 46 405', '0311 - 11 46 405'],
  whatsapp: '923003646405',
  currency: 'PKR',

  // TODO(client): confirm before launch.
  openingHours: null as null | { days: string[]; opens: string; closes: string }[],
  deliveryAreas: null as null | string[],
  deliveryFee: null as null | number,
  minimumOrder: null as null | number,
  geo: null as null | { lat: number; lng: number },
  sameAs: [] as string[], // Google Business Profile, Instagram, Facebook URLs
};

export const siteUrl = 'https://fryit.pk';

export const fullAddress = `${business.address.street}, ${business.address.area}, ${business.address.city}`;

export const telHref = (i = 0) => `tel:${business.phones[i]}`;

export const mapsQuery = encodeURIComponent(`${business.name}, ${fullAddress}, Pakistan`);
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;
export const mapEmbedUrl = `https://www.google.com/maps?q=${mapsQuery}&z=16&output=embed`;
