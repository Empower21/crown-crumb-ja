import { NextResponse } from 'next/server';
import type Stripe from 'stripe';
import { getStripe } from '@/lib/stripe';
import { getProductBySlug } from '@/data/products';
import { PICKUP_NOTE, DELIVERY_NOTE, slugKey } from '@/data/christmas';

type SessionParams = NonNullable<Parameters<Stripe['checkout']['sessions']['create']>[0]>;

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * GET /pay/<product-slug>/<quantity>[?colour=<colour>]
 *
 * One-tap card payment link for a single pack, made to be pasted into a
 * WhatsApp chat, a caption or a QR code. Example:
 *
 *   /pay/gift-squares-10oz/50
 *   /pay/mini-squares-5oz/20?colour=purple
 *
 * The price always comes from the catalogue (src/data/products.ts), never
 * from the link, so a link cannot be edited to pay less. The customer is
 * sent straight to Stripe Checkout in JMD. If the product has more than one
 * colour and the link does not name one, Stripe asks for it. Stripe also
 * asks whether the order is for pickup or delivery; delivery is an extra
 * cost that is arranged on WhatsApp, so no delivery fee is charged here.
 */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string; qty: string }> },
) {
  const { slug, qty } = await params;
  const url = new URL(request.url);
  const origin = url.origin;

  const product = getProductBySlug(slug);
  if (!product) return NextResponse.redirect(`${origin}/christmas`, 303);

  const productPage = `${origin}/products/${product.slug}`;
  const tier = product.priceTiers?.find(
    (t) => !t.quoteOnly && !t.rentalPeriod && t.priceJMD !== null && String(t.quantity) === qty,
  );
  if (!tier || tier.priceJMD === null || tier.priceJMD <= 0 || !product.inStock) {
    return NextResponse.redirect(productPage, 303);
  }

  const colours = product.colours ?? [];
  const wanted = url.searchParams.get('colour') ?? url.searchParams.get('color');
  const colour = wanted
    ? colours.find((c) => slugKey(c) === slugKey(wanted))
    : colours.length === 1
      ? colours[0]
      : undefined;

  const customFields: NonNullable<SessionParams['custom_fields']> = [];
  if (!colour && colours.length > 1) {
    customFields.push({
      key: 'colour',
      label: { type: 'custom', custom: 'Colour' },
      type: 'dropdown',
      dropdown: {
        options: colours.map((c) => ({ label: c, value: slugKey(c).replace(/-/g, '') })),
      },
    });
  }
  customFields.push({
    key: 'collection',
    label: { type: 'custom', custom: 'Pickup or delivery' },
    type: 'dropdown',
    dropdown: {
      options: [
        { label: 'Pickup: New Kingston Shopping Centre', value: 'pickup' },
        { label: 'Delivery: extra cost, arranged on WhatsApp', value: 'delivery' },
      ],
    },
  });

  const name = [product.name, tier.unitLabel, colour].filter(Boolean).join(' — ');
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? origin;
  const image = product.images[0]
    ? product.images[0].startsWith('http')
      ? product.images[0]
      : `${base}${product.images[0]}`
    : undefined;

  try {
    const session = await getStripe().checkout.sessions.create({
      mode: 'payment',
      line_items: [
        {
          price_data: {
            currency: 'jmd',
            product_data: { name, images: image ? [image] : undefined },
            unit_amount: Math.round(tier.priceJMD * 100),
          },
          quantity: 1,
        },
      ],
      custom_fields: customFields,
      custom_text: { submit: { message: `${PICKUP_NOTE} ${DELIVERY_NOTE}` } },
      phone_number_collection: { enabled: true },
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: productPage,
      metadata: {
        source: 'crown-crumb-ja-pay-link',
        product: product.slug,
        pack: tier.unitLabel,
        colour: colour ?? 'chosen at checkout',
      },
    });
    if (!session.url) throw new Error('Stripe did not return a checkout URL');
    return NextResponse.redirect(session.url, 303);
  } catch (err) {
    console.error('[pay] Stripe error:', err instanceof Error ? err.message : err);
    return NextResponse.redirect(`${productPage}?pay=unavailable`, 303);
  }
}
