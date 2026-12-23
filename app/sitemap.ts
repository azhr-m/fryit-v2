import type { MetadataRoute } from 'next';
import { siteUrl } from '@/data/business';
import { menuUpdated } from '@/data/menu';
import { menuPagePath, menuPages } from '@/data/menuPages';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/menu/', ...menuPages.map(menuPagePath)].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: menuUpdated,
  }));
}
