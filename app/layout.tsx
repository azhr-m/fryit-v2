import type { Metadata, Viewport } from 'next';
import { Caprasimo, Figtree } from 'next/font/google';
import { business, closingTime, gtmId, siteUrl } from '@/data/business';
import { siteJsonLd, toJsonLd } from '@/lib/jsonld';
import { pageMetadata } from '@/lib/metadata';
import './globals.css';

const heading = Caprasimo({ weight: '400', subsets: ['latin'], display: 'swap', variable: '--font-heading' });
const body = Figtree({
  weight: ['400', '600', '700', '800'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
});

const title = 'Fry It: Burgers, Wraps & Wings in Satellite Town, Gujranwala';
const description =
  `Zinger & smash burgers, wraps, fries, pasta and wings in Satellite Town, Gujranwala. Takeaway & delivery, open until ${closingTime}. Order on WhatsApp.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMetadata({ title, description, path: '/' }),
  applicationName: business.name,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  formatDetection: { telephone: true, address: true },
  other: {
    'geo.region': business.address.regionCode,
    'geo.placename': business.address.city,
    ...(business.geo
      ? {
          'geo.position': `${business.geo.lat};${business.geo.lng}`,
          ICBM: `${business.geo.lat}, ${business.geo.lng}`,
        }
      : {}),
  },
};

export const viewport: Viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        {/* Flag JS before first paint so reveal start-states never hide content for no-JS visitors. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(siteJsonLd()) }} />
      </head>
      <body>
        {children}
        {/* Production only, so `npm run dev` never counts as a visit. A plain script, so add-csp.mjs can hash it. */}
        {process.env.NODE_ENV === 'production' && (
          <script
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${gtmId}';document.head.appendChild(s);`,
            }}
          />
        )}
      </body>
    </html>
  );
}
