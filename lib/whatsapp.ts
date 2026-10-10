import { business } from '@/data/business';

export const whatsappUrl = (text = "Hi Fry It, I'd like to order: ") =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;

export const whatsappItemUrl = (item: string, category: string, price: number) =>
  whatsappUrl(`Hi Fry It, I'd like to order: ${item} (${category}) – Rs ${price}`);
