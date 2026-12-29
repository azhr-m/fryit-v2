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
    postalCode: '52250',
    country: 'PK',
  },
  phones: ['+923003646405', '+923111146405'],
  phonesDisplay: ['0300 - 36 46 405', '0311 - 11 46 405'],
  whatsapp: '923003646405',
  currency: 'PKR',

  // Matches the Google Business Profile (checked 2026-12-21). Closing time is after midnight.
  openingHours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '15:30', closes: '02:00' },
    { days: ['Sunday'], opens: '15:00', closes: '02:00' },
  ] as null | { days: string[]; opens: string; closes: string }[],

  paymentMethods: ['Cash', 'Bank transfer'],
  // Reads as "We deliver to …".
  deliveryAreas: ['main Gujranwala city'] as null | string[],
  // TODO(client): confirm before launch.
  deliveryFee: null as null | number,
  minimumOrder: null as null | number,
  geo: null as null | { lat: number; lng: number },
  // Social profiles listed on the Google Business Profile.
  sameAs: [
    'https://www.instagram.com/fryit.official',
    'https://www.facebook.com/profile.php?id=61595586380436',
    'https://www.tiktok.com/@fryit.official',
  ] as string[],
};

export const siteUrl = 'https://fryit.pk';

/** MCP server for AI assistants (public/mcp.php). */
export const mcpUrl = `${siteUrl}/mcp.php`;

/** Google Tag Manager container. It loads GA4 (G-C94N1682VF); don't also add GA4 to the site or visits count twice. */
export const gtmId = 'GTM-KQTQJC2F';

export const fullAddress = `${business.address.street}, ${business.address.area}, ${business.address.city}`;

export const telHref = (i = 0) => `tel:${business.phones[i]}`;

export const mapsQuery = encodeURIComponent(`${business.name}, ${fullAddress}, Pakistan`);
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;
export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
export const mapEmbedUrl = `https://www.google.com/maps?q=${mapsQuery}&z=16&output=embed`;

/** "15:30" → "3:30 pm" */
const clock = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return `${h % 12 || 12}${m ? `:${String(m).padStart(2, '0')}` : ''} ${h < 12 ? 'am' : 'pm'}`;
};

/** "Monday to Saturday 3:30 pm to 2 am, Sunday 3 pm to 2 am"; null until hours are set. Days in a group must be consecutive. */
export const openingHoursText =
  business.openingHours
    ?.map(({ days, opens, closes }) => {
      const label = days.length > 1 ? `${days[0]} to ${days[days.length - 1]}` : days[0];
      return `${label} ${clock(opens)} to ${clock(closes)}`;
    })
    .join(', ') ?? null;

/** [days, opens, closes] rows for an hours table. */
export const openingRows = (business.openingHours ?? []).map(({ days, opens, closes }) => [
  days.length > 1 ? `${days[0]} to ${days[days.length - 1]}` : days[0],
  clock(opens),
  clock(closes),
]);

/** The closing time shared by every day, e.g. "2 am". Copy says "every night", so mixed closing times fail the build. */
export const closingTime = (() => {
  const times = new Set(openingRows.map((r) => r[2]));
  if (times.size !== 1) throw new Error('business: closing time differs by day, so reword the "every night" copy');
  return [...times][0];
})();
