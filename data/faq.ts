import { business, fullAddress, openingHoursText } from './business';
import { menuStats } from './menu';

// TODO(client): confirm every answer before launch, especially delivery areas,
// hours and minimum order. Answers only state facts we already know.
const [p1, p2] = business.phonesDisplay;

export const faq: { q: string; a: string }[] = [
  {
    q: 'Do you deliver?',
    a: `Yes. Fry It is a takeaway and delivery kitchen. Order on call or WhatsApp and we bring it to you, or collect it from ${fullAddress}.`,
  },
  {
    q: 'Which areas do you deliver to?',
    a: business.deliveryAreas
      ? `We deliver to ${business.deliveryAreas.join(', ')}. Send your address on WhatsApp (${p1}) and we'll confirm.`
      : `We deliver around ${business.address.area}, ${business.address.city}. Call or WhatsApp ${p1} to check your area.`,
  },
  {
    q: 'What are your hours?',
    a: openingHoursText
      ? `We're open ${openingHoursText}.`
      : `Call or WhatsApp ${p1} to check today's opening hours.`,
  },
  {
    q: 'How do I order?',
    a: `Call ${p1} or ${p2}, or send a WhatsApp message to ${p1}. Tell us what you want and whether you'll pick up or need delivery.`,
  },
  {
    q: 'Is there a minimum order?',
    a: business.minimumOrder
      ? `The minimum order for delivery is Rs ${business.minimumOrder}.`
      : `Ask when you order and we'll confirm. Items start from Rs ${menuStats.minPrice}.`,
  },
  {
    q: 'How can I pay?',
    a: `We accept ${business.paymentMethods.join(' and ').toLowerCase()}.`,
  },
  {
    q: 'Where are you located?',
    a: `${fullAddress}, Punjab, Pakistan.`,
  },
];
