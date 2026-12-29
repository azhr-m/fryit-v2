import { business, fullAddress, openingHoursText, siteUrl } from '@/data/business';
import { menu, menuUpdated } from '@/data/menu';
import { menuPagePath, pageForCategory } from '@/data/menuPages';
import { whatsappUrl } from '@/lib/whatsapp';

// Also read by the MCP server (public/mcp.php), so keep these field names in step with it.
export const dynamic = 'force-static';

export function GET() {
  return Response.json({
    restaurant: business.name,
    url: siteUrl,
    address: fullAddress,
    phones: business.phones,
    whatsapp: whatsappUrl(),
    service: business.service,
    openingHours: openingHoursText,
    deliveryAreas: business.deliveryAreas,
    paymentMethods: business.paymentMethods,
    currency: business.currency,
    updated: menuUpdated,
    categories: menu.map((c) => ({
      name: c.name,
      url: `${siteUrl}${menuPagePath(pageForCategory(c.slug))}`,
      items: c.items.map((i) => ({ name: i.name, price: i.price, ...(i.desc && { description: i.desc }) })),
    })),
  });
}
