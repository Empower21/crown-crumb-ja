// src/data/christmas.ts
//
// Christmas & New Year 2026 campaign: the four product groups sold from stock
// in Jamaica, plus the pickup / delivery wording used on the site and on the
// Stripe checkout page. Change the wording here and it changes everywhere.

/** Slugs of the campaign products, in the order they appear on /christmas. */
export const christmasSlugs = [
  'mini-cups-3oz',
  'mini-squares-5oz',
  'gift-squares-10oz',
  'bread-bags-with-handle',
] as const;

export const PICKUP_NOTE =
  'Pickup is at New Kingston Shopping Centre on scheduled days. Call or WhatsApp us for the schedule.';

export const DELIVERY_NOTE =
  'Delivery is an additional cost, quoted on WhatsApp before your order goes out.';

export const PAYMENT_NOTE =
  'Payment confirms your order. Pay by card here, or ask us on WhatsApp for bank transfer details.';

/** Lower-case, dash-separated key for matching colours and tiers in URLs. */
export function slugKey(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Direct card-payment link for one pack of one product: /pay/<slug>/<quantity>. */
export function payPath(slug: string, quantity: number, colour?: string): string {
  const base = `/pay/${slug}/${quantity}`;
  return colour ? `${base}?colour=${slugKey(colour)}` : base;
}
