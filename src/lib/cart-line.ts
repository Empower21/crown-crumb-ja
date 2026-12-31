// src/lib/cart-line.ts
//
// One place that knows how a cart slug is spelled and what it costs.
//
//   <product>                       entry price
//   <product>::<tier>               tier price
//   <product>::<tier>::<colour>     tier price, colour on the line name
//   kit::<vendor kit>               the kit price, not the sum of its parts
//
// A line that contains the table cover may end in "~<cover colour>". That is a
// customer request and never changes the price.
//
// The browser builds lines with tierLine() and kitLine(). The checkout route
// prices them again with priceCartLine(), so an edited request cannot pay less.

import type { Product, VendorKit } from '@/types';
import { products } from '@/data/products';
import { getVendorKitBySlug } from '@/data/vendor-kits';
import { COVER_COLOURS } from '@/data/stall-options';
import { slugKey } from '@/data/christmas';

const KIT = 'kit';
const COVER = 'table-cloth';

const coverNote = (colour: string) => `(cover colour wanted: ${colour}, to be confirmed)`;

/** Cart line for a product, with the chosen tier and colour when it has them. */
export function tierLine(product: Product, tierLabel?: string | null, colour?: string | null): Product {
  const tier = product.priceTiers?.find((t) => t.unitLabel === tierLabel);
  if (!tier || tier.quoteOnly || tier.priceJMD === null) return product;
  return {
    ...product,
    slug: [product.slug, slugKey(tier.unitLabel), colour && slugKey(colour)].filter(Boolean).join('::'),
    name: [product.name, tier.unitLabel, colour].filter(Boolean).join(' — '),
    price: tier.priceJMD,
  };
}

/** One cart line for a whole vendor kit, at the kit price. */
export function kitLine(kit: VendorKit): Product {
  const parts = products.filter((p) => kit.includedProductSlugs.includes(p.slug));
  return {
    slug: `${KIT}::${kit.slug}`,
    name: `${kit.name} kit (${parts.length} products)`,
    category: 'vendor-kits',
    description: kit.description,
    features: parts.map((p) => p.name),
    images: [kit.image],
    tags: [],
    price: kit.price,
    comparePrice: kit.comparePrice,
    inStock: true,
    contents: { pieces: parts.length, bulky: parts.filter((p) => p.bulkyItem).length },
  };
}

/** Adds the table cover colour the customer asked for to a line. */
export function withCoverColour(line: Product, colour: string): Product {
  return { ...line, slug: `${line.slug}~${slugKey(colour)}`, name: `${line.name} ${coverNote(colour)}` };
}

export type PricedLine =
  | { ok: true; name: string; priceJMD: number; image?: string }
  | { ok: false; error: string };

/** Works out the name and price of a cart slug from the catalogue alone. */
export function priceCartLine(cartSlug: unknown): PricedLine {
  const raw = String(cartSlug ?? '');
  const [path, coverKey, ...extra] = raw.split('~');
  const [baseSlug, optionKey, colourKey] = path.split('::');

  let line: { name: string; priceJMD: number | null; image?: string };
  let hasCover: boolean;

  if (baseSlug === KIT) {
    const kit = getVendorKitBySlug(optionKey ?? '');
    if (!kit || colourKey) return { ok: false, error: `Unknown product: ${raw}` };
    const built = kitLine(kit);
    line = { name: built.name, priceJMD: built.price, image: kit.image };
    hasCover = kit.includedProductSlugs.includes(COVER);
  } else {
    const product = products.find((p) => p.slug === baseSlug);
    if (!product) return { ok: false, error: `Unknown product: ${raw}` };
    line = { name: product.name, priceJMD: product.price, image: product.images[0] };
    hasCover = product.slug === COVER;

    if (optionKey) {
      const tier = product.priceTiers?.find((t) => slugKey(t.unitLabel) === slugKey(optionKey));
      if (!tier || tier.quoteOnly) return { ok: false, error: `Unknown option for ${product.name}` };
      const colour = colourKey
        ? product.colours?.find((c) => slugKey(c) === slugKey(colourKey))
        : undefined;
      if (colourKey && !colour) return { ok: false, error: `Unknown colour for ${product.name}` };
      line.priceJMD = tier.priceJMD;
      line.name = [product.name, tier.unitLabel, colour].filter(Boolean).join(' — ');
    }
  }

  if (coverKey !== undefined) {
    const cover = COVER_COLOURS.find((c) => slugKey(c.name) === coverKey);
    if (!hasCover || !cover || extra.length) return { ok: false, error: `Unknown colour for ${line.name}` };
    line.name = `${line.name} ${coverNote(cover.name)}`;
  }

  if (line.priceJMD === null || line.priceJMD <= 0) {
    return { ok: false, error: `Cannot charge for ${line.name} — price unavailable` };
  }
  return { ok: true, name: line.name, priceJMD: line.priceJMD, image: line.image };
}
