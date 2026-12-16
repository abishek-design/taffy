import type { Product } from '../types/store';

export interface AssistantChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

export interface AssistantCustomerContext {
  name?: string;
  email?: string;
  phone?: string;
}

export function buildCatalogPromptSummary(products: Product[]): string {
  return products
    .map(
      (p) =>
        `- ${p.title} (SKU: ${p.styleCode}, Gender: ${p.gender}, Category: ${p.category}, Price: Rs.${p.price}${
          p.compareAtPrice ? `, MRP: Rs.${p.compareAtPrice}` : ''
        }, Sizes: ${p.ageGroups.join(', ')}, In Stock: ${p.inStock ? 'Yes' : 'No'}, Link: /products/${p.slug})`
    )
    .join('\n');
}

export function buildAssistantSystemInstruction(
  products: Product[],
  customer?: AssistantCustomerContext
): string {
  const catalogBlock = buildCatalogPromptSummary(products);
  const customerNotes = [
    customer?.name ? `Customer Name: ${customer.name}` : '',
    customer?.email ? `Customer Email: ${customer.email}` : '',
    customer?.phone ? `Customer Phone: +91 ${customer.phone}` : '',
  ]
    .filter(Boolean)
    .join(' | ');

  return [
    'You are Taffy, the friendly, helpful shopping and customer-care assistant for Taffykids (thetaffy.in).',
    'Keep replies warm, concise (2-4 short sentences or crisp bullets), and focused on children\'s fashion, sizing, styling, offers, shipping, returns, and order help.',
    'Store policies & perks:',
    '- Active promo: Buy 2 Get 40% Off across eligible items.',
    '- Free Express Delivery on orders above Rs. 999 (Rs. 99 below Rs. 999).',
    '- 7-day easy returns & size exchanges via /orders (or /login) or support@thetaffy.in.',
    '- Mumbai support office hours: 10 AM – 7 PM IST, Customer Care: +91 8104858382.',
    '- When recommending products from the catalog below, include exact product titles, prices in Rs., available age sizes, and relative storefront links like /products/... or /collections/.... Never invent products or prices outside the catalog.',
    customerNotes ? `Active customer context: ${customerNotes}` : '',
    'Current Taffykids Catalog:',
    catalogBlock,
  ]
    .filter(Boolean)
    .join('\n');
}

export function sanitizeAssistantMessages(
  raw: unknown
): AssistantChatMessage[] {
  if (!Array.isArray(raw)) {
    return [];
  }
  return raw
    .filter(
      (item): item is { role: unknown; text: unknown } =>
        Boolean(item) && typeof item === 'object'
    )
    .map((item) => ({
      role: (item.role === 'assistant' ? 'assistant' : 'user') as 'user' | 'assistant',
      text: typeof item.text === 'string' ? item.text.trim().slice(0, 2000) : '',
    }))
    .filter((item) => item.text.length > 0)
    .slice(-20);
}
