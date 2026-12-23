import { business, fullAddress, siteUrl } from '@/data/business';
import { menu, menuUpdated } from '@/data/menu';
import { menuPagePath, pageForCategory } from '@/data/menuPages';
import { whatsappUrl } from '@/lib/whatsapp';

export const dynamic = 'force-static';

export function GET() {
  return Response.json({
    restaurant: business.name,
    url: siteUrl,
    address: fullAddress,
    phones: business.phones,
    whatsapp: whatsappUrl(),
    service: business.service,
    currency: business.currency,
    updated: menuUpdated,
    categories: menu.map((c) => ({
      name: c.name,
      url: `${siteUrl}${menuPagePath(pageForCategory(c.slug))}`,
      items: c.items.map((i) => ({ name: i.name, price: i.price, ...(i.desc && { description: i.desc }) })),
    })),
  });
}
