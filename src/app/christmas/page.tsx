import type { Metadata } from 'next';
import Link from 'next/link';
import { ProductCard } from '@/components/products/ProductCard';
import { getProductBySlug } from '@/data/products';
import { christmasSlugs, PICKUP_NOTE, DELIVERY_NOTE, PAYMENT_NOTE } from '@/data/christmas';
import { whatsappLink } from '@/lib/utils';
import type { Product } from '@/types';

export const metadata: Metadata = {
  title: 'Christmas Tins & Bread Bags',
  description:
    'Mini cups, mini square cake pans, 10oz gift squares and bread bags with handles. In stock in Jamaica. Pickup at New Kingston Shopping Centre or delivery at extra cost.',
  openGraph: {
    title: 'Christmas Tins & Bread Bags | Crown Crumb JA',
    description:
      'Bake it. Pack it. Gift it. Sell it. Foil tins with lids, spoons and tamper seals, in stock in Jamaica.',
    images: [{ url: '/products/christmas/gift-squares/champagne-styled.jpg' }],
  },
};

const INFO: { title: string; body: string; shadow: string }[] = [
  { title: 'Pickup', body: PICKUP_NOTE, shadow: '#CCFF00' },
  { title: 'Delivery', body: DELIVERY_NOTE, shadow: '#FF5DA2' },
  { title: 'Payment', body: PAYMENT_NOTE, shadow: '#C9BCEF' },
];

const ORDER_MSG =
  "Hi Crown Crumb! I'd like to order Christmas tins. Please send the pickup schedule.";

export default function ChristmasPage() {
  const items = christmasSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is Product => Boolean(p));

  return (
    <>
      {/* Hero */}
      <section
        className="relative overflow-hidden border-b-[3px] border-cc-ink px-6 pt-[60px] pb-[64px] text-center"
        style={{ background: '#B7A8E6' }}
      >
        <span className="cc-kick relative -rotate-2">In stock in Jamaica</span>
        <h1
          className="relative font-heading uppercase text-cc-plum mt-[18px] mb-3"
          style={{ fontSize: 'clamp(34px,6vw,68px)', lineHeight: 0.92, letterSpacing: '-0.03em' }}
        >
          Bake it. Pack it. Gift it. Sell it.
        </h1>
        <p className="relative mx-auto max-w-[620px] text-[17px] font-semibold text-cc-plum">
          Foil tins for Christmas cake, pudding and brownies. Every tin set comes with a clear
          lid, a spoon and a tamper seal. Bread bags with handles are sold on their own.
        </p>
        <div className="relative mt-7 flex flex-wrap items-center justify-center gap-3">
          <a href="#range" className="cc-btn cc-btn-lime">
            See the range
          </a>
          <a
            href={whatsappLink(ORDER_MSG)}
            target="_blank"
            rel="noopener noreferrer"
            className="cc-btn cc-btn-wa"
          >
            Order pon WhatsApp
          </a>
        </div>
      </section>

      {/* Range */}
      <section id="range" className="px-4 pt-12 pb-6 scroll-mt-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-crown-white mb-2">
            Four ways to pack it
          </h2>
          <p className="text-crown-muted max-w-2xl mb-8">
            Pick a size, then a pack and a colour. One price per size, whatever the colour.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {items.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Pickup, delivery, payment */}
      <section className="px-4 pt-8 pb-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-3">
          {INFO.map((card) => (
            <div
              key={card.title}
              className="rounded-[22px] border-[3px] border-cc-ink bg-cc-cream p-6"
              style={{ boxShadow: `7px 7px 0 ${card.shadow}` }}
            >
              <h3 className="font-heading text-sm uppercase text-cc-lav-deep mb-2">{card.title}</h3>
              <p className="text-[15px] font-semibold leading-relaxed text-cc-ink">{card.body}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-7xl text-sm text-crown-muted">
          Need more than 100 sets?{' '}
          <Link href="/contact" className="font-bold text-cc-lav-deep underline">
            Ask for a wholesale quote
          </Link>
          .
        </p>
      </section>
    </>
  );
}
