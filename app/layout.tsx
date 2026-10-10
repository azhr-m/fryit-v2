import type { Metadata, Viewport } from 'next';
import { Caprasimo, Figtree } from 'next/font/google';
import Script from 'next/script';
import { business, siteUrl } from '@/data/business';
import { siteJsonLd, toJsonLd } from '@/lib/jsonld';
import './globals.css';

const heading = Caprasimo({ weight: '400', subsets: ['latin'], display: 'swap', variable: '--font-heading' });
const body = Figtree({
  weight: ['400', '600', '700', '800'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
});

const title = 'Fry It: Burgers, Wraps, Fries & Wings | Takeaway & Delivery in Satellite Town, Gujranwala';
const ogAlt = 'Fry It: Hot, fast, handed over. Takeaway & delivery in Satellite Town, Gujranwala';
const description =
  'Fry It serves zinger & smash burgers, wraps, fries, pasta and wings in Satellite Town, Gujranwala. Takeaway & delivery. Order on call or WhatsApp.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: '%s | Fry It' },
  description,
  applicationName: business.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_PK',
    url: '/',
    siteName: business.name,
    title,
    description,
    images: [{ url: '/og.png', width: 1200, height: 630, alt: ogAlt }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og.png'] },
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

const gaId = process.env.NEXT_PUBLIC_GA_ID;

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
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="lazyOnload" />
            <Script id="ga4" strategy="lazyOnload">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
