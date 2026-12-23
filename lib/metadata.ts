import type { Metadata } from 'next';
import { business } from '@/data/business';

const ogImage = {
  url: '/og.png',
  width: 1200,
  height: 630,
  alt: 'Fry It: Hot, fast, handed over. Takeaway & delivery in Satellite Town, Gujranwala',
};

/** Title, description, canonical and share tags for one page. `path` ends in a slash. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }) {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_PK',
      url: path,
      siteName: business.name,
      title,
      description,
      images: [ogImage],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/og.png'] },
  } satisfies Metadata;
}
