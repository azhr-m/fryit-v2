import { business, directionsUrl, fullAddress, siteUrl } from '@/data/business';
import { faq } from '@/data/faq';
import { formatPrice, menu, menuStats, menuUpdated } from '@/data/menu';
import { whatsappUrl } from './whatsapp';

const TBC = 'To be confirmed — call or WhatsApp to check.';

/** llms.txt (https://llmstxt.org) built from the same data as the page. */
export function buildLlmsTxt({ full = false } = {}) {
  const { address } = business;
  const hours = business.openingHours
    ? business.openingHours.map((h) => `${h.days.join(', ')} ${h.opens}–${h.closes}`).join('; ')
    : TBC;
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
    `- Directions: ${directionsUrl}`,
    `- Website: ${siteUrl}/`,
    '',
    `## Menu (prices in PKR, updated ${menuUpdated})`,
    '',
    ...menu.flatMap((c) => [`### ${c.name}`, '', ...c.items.map((i) => `- ${i.name}: ${formatPrice(i.price)}${i.desc ? ` (${i.desc})` : ''}`), '']),
    '## Machine-readable',
    '',
    `- [Menu JSON](${siteUrl}/menu.json): every category, item and price`,
    full ? '' : `- [Full version with FAQ](${siteUrl}/llms-full.txt)`,
  ];

  if (full) {
    lines.push('## FAQ', '');
    for (const f of faq) lines.push(`### ${f.q}`, '', f.a, '');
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
