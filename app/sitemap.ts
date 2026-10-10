import type { MetadataRoute } from 'next';
import { siteUrl } from '@/data/business';
import { menuUpdated } from '@/data/menu';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl}/`, lastModified: menuUpdated, changeFrequency: 'monthly', priority: 1 }];
}
