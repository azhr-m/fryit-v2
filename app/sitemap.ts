import type { MetadataRoute } from 'next';
import { siteUrl } from '@/data/business';
import { guideModified, guidePath, guides } from '@/data/guides';
import { menu, menuUpdated, type MenuItem } from '@/data/menu';
import { item, menuPagePath, menuPages } from '@/data/menuPages';
import { photoUrl } from '@/lib/jsonld';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, lastModified: string, items: MenuItem[] = []) => ({
    url: `${siteUrl}${path}`,
    lastModified,
    images: [...new Set(items.flatMap((i) => (i.image ? [photoUrl(i.image.src)] : [])))],
  });
  const allItems = menu.flatMap((c) => c.items);
  const latestGuide = guides.map(guideModified).sort().at(-1) ?? menuUpdated;

  return [
    entry('/', latestGuide, allItems),
    entry('/menu/', menuUpdated, allItems),
    ...menuPages.map((p) => entry(menuPagePath(p), menuUpdated, p.categories.flatMap((c) => c.items))),
    entry('/guides/', latestGuide),
    ...guides.map((g) => entry(guidePath(g), guideModified(g), [item(g.photo)])),
  ];
}
