// What the 3D home page shows, read straight from the shop's own data files.
import type { Product } from '@/types';
import { products } from '@/data/products';
import { vendorKits } from '@/data/vendor-kits';

/** What the WhatsApp bubble in the top bar writes for the customer. */
export const WA_MESSAGE = "Hi Crown Crumb! I'm interested in your products.";

/** Items that exist on the 3D stall, with the short names used on its buttons. */
export const SHORT: Record<string, string> = {
  'mini-chalkboard-stands': 'Chalkboards',
  'chalk-markers': 'Chalk markers',
  'handmade-sealed-bags': 'Sealed bags',
  'dome-containers': 'Dome containers',
  'bakery-bags-with-window': 'Window bags',
  'table-cloth': 'Table cover',
  'wooden-display-risers': 'Risers',
  'adjustable-pedestal-stand': 'Sign stand',
  'cupcake-baking-cups': 'Cupcake cups',
  'ice-pack-sheets': 'Ice sheets',
  'mini-loaf-tins-with-lids': 'Loaf tins',
  'insulated-food-delivery-bag': 'Insulated bag',
  'popup-canopy-tent': '10x10 tent',
  'popup-canopy-tent-10x30': '10x30 tent',
  'digital-signage-display': 'Digital sign',
  'pocket-camera': 'Pocket camera',
  'lightbulb-camera': 'Bulb camera',
};

export const CATEGORIES: Record<string, string> = {
  all: 'All',
  'display-signage': 'Display',
  packaging: 'Packaging',
  'baking-supplies': 'Baking',
  'cold-chain': 'Cold chain',
  'canopy-tents': 'Tents',
  'digital-tools': 'Digital',
};

export const RISERS = 'wooden-display-risers';
export const COVER = 'table-cloth';

export const PRODUCTS: Product[] = products;
export const KITS = vendorKits;
export const BY: Record<string, Product> = Object.fromEntries(products.map((p) => [p.slug, p]));

/** Pictures drawn for this page. A new product shows its first photo until it has one. */
const DRAWN = new Set([
  ...Object.keys(SHORT),
  'bread-bags-with-handle',
  'gift-squares-10oz',
  'mini-cups-3oz',
  'mini-squares-5oz',
]);
export const picture = (p: Product) => (DRAWN.has(p.slug) ? `/home3d/${p.slug}.webp` : p.images[0]);

/** Tiers a customer can buy without asking for a quote. */
export const sellable = (p: Product) =>
  (p.priceTiers ?? []).filter((t) => !t.quoteOnly && t.priceJMD !== null) as { unitLabel: string; priceJMD: number }[];
export const hasRange = (p: Product) => new Set(sellable(p).map((t) => t.priceJMD)).size > 1;

export const esc = (s: string) =>
  s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

/** A price in Jamaican dollars. The browser rewrites it when the visitor picks another currency. */
export const price = (jmd: number | null, text?: string) =>
  jmd === null ? 'Price on request' : `<span data-jmd="${jmd}">${text ?? `J$${jmd.toLocaleString('en-JM')}`}</span>`;
