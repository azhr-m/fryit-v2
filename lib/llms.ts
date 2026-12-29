import { business, directionsUrl, fullAddress, mcpUrl, siteUrl, openingHoursText } from '@/data/business';
import { faq } from '@/data/faq';
import { formatPrice, menu, menuStats, menuUpdated } from '@/data/menu';
import { guidePath, guides } from '@/data/guides';
import { menuPagePath, menuPages } from '@/data/menuPages';
import { whatsappUrl } from './whatsapp';

const TBC = 'To be confirmed — call or WhatsApp to check.';

/** llms.txt (https://llmstxt.org) built from the same data as the page. */
export function buildLlmsTxt({ full = false } = {}) {
  const { address } = business;
  const hours = openingHoursText ?? TBC;
  const areas = business.deliveryAreas ? business.deliveryAreas.join(', ') : `${address.area}, ${address.city}. ${TBC}`;

  const lines = [
    `# ${business.name}`,
    '',
    `> ${business.name} is a takeaway and delivery restaurant at ${fullAddress}, ${address.region}, Pakistan, serving burgers, wraps, fries, pasta and wings from ${formatPrice(menuStats.minPrice)}. Order by phone or WhatsApp.`,
    '',
    '## Contact & ordering',
    '',
    `- Address: ${fullAddress}, ${address.region}, Pakistan`,
    `- Phone: ${business.phonesDisplay.join(' / ')} (${business.phones.join(', ')})`,
    `- WhatsApp: ${whatsappUrl()}`,
    `- Service: ${business.service}`,
    `- Opening hours: ${hours}`,
    `- Delivery areas: ${areas}`,
    `- Payment: ${business.paymentMethods.join(', ')}`,
    `- Directions: ${directionsUrl}`,
    `- Website: ${siteUrl}/`,
    '',
    `## Menu (prices in PKR, updated ${menuUpdated})`,
    '',
    ...menu.flatMap((c) => [`### ${c.name}`, '', ...c.items.map((i) => `- ${i.name}: ${formatPrice(i.price)}${i.desc ? ` (${i.desc})` : ''}`), '']),
    '## Pages',
    '',
    `- [Full menu](${siteUrl}/menu/): every item and price`,
    ...menuPages.map((p) => `- [${p.name}](${siteUrl}${menuPagePath(p)}): ${p.description}`),
    '',
    '## Guides',
    '',
    ...guides.map((g) => `- [${g.h1}](${siteUrl}${guidePath(g)}): ${g.description}`),
    '',
    '## Machine-readable',
    '',
    `- [Menu JSON](${siteUrl}/menu.json): every category, item and price`,
    `- [MCP server](${mcpUrl}): lets AI assistants read the menu and prepare a WhatsApp order link (Streamable HTTP, no login)`,
    full ? '' : `- [Full version with FAQ](${siteUrl}/llms-full.txt)`,
  ];

  if (full) {
    lines.push('## FAQ', '');
    // Each page's last question is "how to order", which the main FAQ already covers.
    for (const f of [...faq, ...menuPages.flatMap((p) => p.qa.slice(0, -1)), ...guides.flatMap((g) => g.qa)]) lines.push(`### ${f.q}`, '', f.a, '');
  }

  return (
    lines
      .join('\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim() + '\n'
  );
}

export const textResponse = (body: string) =>
  new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
