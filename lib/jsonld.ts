import { business, fullAddress, siteUrl } from '@/data/business';
import { faq } from '@/data/faq';
import { menu, menuUpdated, priceRange } from '@/data/menu';
import { whatsappUrl } from './whatsapp';

const id = (frag: string) => `${siteUrl}/#${frag}`;

const postalAddress = {
  '@type': 'PostalAddress',
  streetAddress: business.address.street,
  addressLocality: `${business.address.area}, ${business.address.city}`,
  addressRegion: business.address.region,
  addressCountry: business.address.country,
};

export function siteJsonLd() {
  const restaurant: Record<string, unknown> = {
    '@type': 'FastFoodRestaurant',
    '@id': id('restaurant'),
    name: business.name,
    slogan: business.tagline,
    description: `${business.name} is a takeaway and delivery restaurant at ${fullAddress}, serving burgers, wraps, fries, pasta and wings.`,
    url: siteUrl,
    logo: `${siteUrl}/icon-512.png`,
    image: `${siteUrl}/og.png`,
    telephone: business.phones,
    address: postalAddress,
    servesCuisine: [...business.cuisines, 'Fast food'],
    priceRange,
    currenciesAccepted: business.currency,
    paymentAccepted: 'Cash',
    hasMenu: { '@id': id('menu') },
    areaServed: business.deliveryAreas ?? { '@type': 'City', name: business.address.city },
    potentialAction: {
      '@type': 'OrderAction',
      deliveryMethod: ['https://schema.org/OnSitePickup', 'http://purl.org/goodrelations/v1#DeliveryModeOwnFleet'],
      target: [
        ...business.phones.map((p) => ({ '@type': 'EntryPoint', urlTemplate: `tel:${p}` })),
        { '@type': 'EntryPoint', urlTemplate: whatsappUrl() },
      ],
    },
  };
  if (business.geo) {
    restaurant.geo = { '@type': 'GeoCoordinates', latitude: business.geo.lat, longitude: business.geo.lng };
  }
  if (business.openingHours) {
    restaurant.openingHoursSpecification = business.openingHours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    }));
  }
  if (business.sameAs.length) restaurant.sameAs = business.sameAs;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      restaurant,
      {
        '@type': 'Organization',
        '@id': id('organization'),
        name: business.name,
        url: siteUrl,
        logo: `${siteUrl}/icon-512.png`,
        ...(business.sameAs.length ? { sameAs: business.sameAs } : {}),
      },
      {
        '@type': 'WebSite',
        '@id': id('website'),
        name: business.name,
        url: siteUrl,
        inLanguage: 'en',
        publisher: { '@id': id('organization') },
      },
    ],
  };
}

export function pageJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Menu',
        '@id': id('menu'),
        name: `${business.name} menu`,
        url: `${siteUrl}/#menu`,
        inLanguage: 'en',
        dateModified: menuUpdated,
        hasMenuSection: menu.map((c) => ({
          '@type': 'MenuSection',
          name: c.name,
          hasMenuItem: c.items.map((i) => ({
            '@type': 'MenuItem',
            name: i.name,
            ...(i.desc && { description: i.desc }),
            offers: { '@type': 'Offer', price: i.price, priceCurrency: business.currency },
          })),
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': id('faq'),
        mainEntity: faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };
}

/** Serialize for a <script type="application/ld+json">, escaping `<` so it can't close the tag. */
export const toJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\u003c');
