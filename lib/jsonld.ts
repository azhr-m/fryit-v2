import { business, fullAddress, mapUrl, siteUrl } from '@/data/business';
import { faq } from '@/data/faq';
import { menu, menuUpdated, priceRange, type MenuCategory } from '@/data/menu';
import { guideModified, guidePath, guides, type Guide } from '@/data/guides';
import { item, menuPagePath, type MenuPage } from '@/data/menuPages';
import { whatsappUrl } from './whatsapp';

const id = (frag: string) => `${siteUrl}/#${frag}`;

const postalAddress = {
  '@type': 'PostalAddress',
  streetAddress: `${business.address.street}, ${business.address.area}`,
  addressLocality: business.address.city,
  addressRegion: business.address.region,
  postalCode: business.address.postalCode,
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
    hasMap: mapUrl,
    servesCuisine: [...business.cuisines, 'Fast food'],
    priceRange,
    currenciesAccepted: business.currency,
    paymentAccepted: business.paymentMethods.join(', '),
    hasMenu: { '@type': 'Menu', '@id': id('menu'), url: `${siteUrl}/menu/` },
    areaServed: { '@type': 'City', name: business.address.city },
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

/** Absolute URL of a photo's 640px WebP (same naming as lib/imageLoader.ts). */
export const photoUrl = (src: string) => `${siteUrl}/img/${src.split('/').pop()!.split('.')[0]}-640.webp`;

const menuSection = (c: MenuCategory) => ({
  '@type': 'MenuSection',
  '@id': id(`menu-${c.slug}`),
  name: c.name,
  hasMenuItem: c.items.map((i) => ({
    '@type': 'MenuItem',
    name: i.name,
    ...(i.desc && { description: i.desc }),
    ...(i.image && { image: photoUrl(i.image.src) }),
    offers: { '@type': 'Offer', price: i.price, priceCurrency: business.currency },
  })),
});

const fullMenu = () => ({
  '@type': 'Menu',
  '@id': id('menu'),
  name: `${business.name} menu`,
  url: `${siteUrl}/menu/`,
  inLanguage: 'en',
  dateModified: menuUpdated,
  hasMenuSection: menu.map(menuSection),
});

type SubPage = { title: string; description: string; trail: { name: string; path: string }[]; mainEntity: unknown; modified?: string };

/** WebPage + breadcrumbs for a page below the homepage. `trail` runs from the first level down to the page itself. */
const subPage = ({ title, description, trail, mainEntity, modified = menuUpdated }: SubPage) => {
  const url = `${siteUrl}${trail[trail.length - 1].path}`;
  return [
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: 'en',
      dateModified: modified,
      isPartOf: { '@id': id('website') },
      about: { '@id': id('restaurant') },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      mainEntity,
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [{ name: 'Home', path: '/' }, ...trail].map((t, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: t.name,
        item: `${siteUrl}${t.path}`,
      })),
    },
  ];
};

const menuCrumb = { name: 'Menu', path: '/menu/' };

export const menuJsonLd = ({ title, description }: { title: string; description: string }) => ({
  '@context': 'https://schema.org',
  '@graph': [...subPage({ title, description, trail: [menuCrumb], mainEntity: { '@id': id('menu') } }), fullMenu()],
});

export const menuPageJsonLd = (page: MenuPage) => ({
  '@context': 'https://schema.org',
  '@graph': [
    ...subPage({
      title: page.title,
      description: page.description,
      trail: [menuCrumb, { name: page.name, path: menuPagePath(page) }],
      mainEntity: page.categories.map((c) => ({ '@id': id(`menu-${c.slug}`) })),
    }),
    ...page.categories.map(menuSection),
  ],
});

const guidesCrumb = { name: 'Guides', path: '/guides/' };

export const guidesJsonLd = ({ title, description }: { title: string; description: string }) => ({
  '@context': 'https://schema.org',
  '@graph': subPage({
    title,
    description,
    trail: [guidesCrumb],
    modified: guides.map(guideModified).sort().at(-1),
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: guides.map((g, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: g.h1,
        url: `${siteUrl}${guidePath(g)}`,
      })),
    },
  }),
});

export const guideJsonLd = (guide: Guide) => {
  const url = `${siteUrl}${guidePath(guide)}`;
  const { image } = item(guide.photo);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...subPage({
        title: guide.title,
        description: guide.description,
        trail: [guidesCrumb, { name: guide.name, path: guidePath(guide) }],
        modified: guideModified(guide),
        mainEntity: { '@id': `${url}#article` },
      }),
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: guide.h1,
        description: guide.description,
        inLanguage: 'en',
        datePublished: guide.published,
        dateModified: guideModified(guide),
        ...(image && { image: photoUrl(image.src) }),
        author: { '@type': 'Organization', '@id': id('organization'), name: business.name, url: siteUrl },
        publisher: { '@id': id('organization') },
        mainEntityOfPage: { '@id': `${url}#webpage` },
      },
    ],
  };
};

export function pageJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      fullMenu(),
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
export const toJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');
