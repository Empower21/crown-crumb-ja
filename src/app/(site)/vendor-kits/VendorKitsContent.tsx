'use client';

import Link from 'next/link';
import { vendorKits } from '@/data/vendor-kits';
import { products } from '@/data/products';
import { kitLine } from '@/lib/cart-line';
import { useCart } from '@/context/CartContext';
import { formatPrice, whatsappLink } from '@/lib/utils';

type TierStyle = {
  label: string;
  shadow: string;
  dot: string;
  btn: string;
  popular: boolean;
};

const tierStyles: Record<'beginner' | 'intermediate' | 'expert', TierStyle> = {
  beginner: {
    label: 'Beginner Package',
    shadow: '#C9BCEF', // lavender
    dot: '#7B68B8', // lav-deep
    btn: 'cc-btn-lime',
    popular: false,
  },
  intermediate: {
    label: 'Intermediate Package',
    shadow: '#CCFF00', // lime
    dot: '#25D366', // wa green
    btn: 'cc-btn-wa',
    popular: true,
  },
  expert: {
    label: 'Expert Package',
    shadow: '#FF5DA2', // pink
    dot: '#FF5DA2', // pink
    btn: 'cc-btn-lime',
    popular: false,
  },
};

export function VendorKitsContent() {
  const { addItem } = useCart();

  return (
    <div className="bg-cc-cream text-cc-ink">
      {/* Dark plum hero */}
      <section className="bg-cc-plum border-b-4 border-cc-ink px-6 py-14 text-center text-cc-cream">
        <span className="cc-kick inline-block -rotate-2 rounded-full border-2 border-cc-ink bg-cc-lime px-4 py-2 text-xs uppercase text-cc-ink">
          🎁 Curated bundles
        </span>
        <h1 className="font-heading mt-5 mb-3 text-[clamp(40px,7vw,76px)] uppercase leading-[0.9] tracking-[-0.03em] text-cc-lime">
          Pick yuh kit
        </h1>
        <p className="mx-auto max-w-[580px] text-[17px] font-semibold text-cc-lav">
          Three bundles built for every stage of the vendor journey &mdash; from
          your first market day to a full festival anchor. Every kit saves you
          10% versus buying &agrave; la carte.
        </p>
      </section>

      {/* Three kits */}
      <section className="px-6 pt-14 pb-6">
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {vendorKits.map((kit) => {
            const style = tierStyles[kit.tier];
            const kitProducts = kit.includedProductSlugs
              .map((slug) => products.find((p) => p.slug === slug))
              .filter((p): p is NonNullable<typeof p> => Boolean(p));
            const savings =
              kit.comparePrice && kit.price && kit.comparePrice > kit.price
                ? kit.comparePrice - kit.price
                : null;

            return (
              <div
                key={kit.slug}
                id={kit.slug}
                className="relative flex scroll-mt-24 flex-col rounded-[26px] border-[3px] border-cc-ink bg-cc-cream p-7"
                style={{ boxShadow: `8px 8px 0 ${style.shadow}` }}
              >
                {style.popular && (
                  <span className="font-heading absolute -top-3.5 right-6 rotate-[4deg] rounded-full border-2 border-cc-ink bg-cc-pink px-3 py-1.5 text-[11px] uppercase text-white">
                    Most Popular
                  </span>
                )}

                <span className="font-heading text-xs uppercase text-cc-pink">
                  {style.label}
                </span>
                <h3 className="font-heading mt-1.5 mb-1 text-[28px] uppercase leading-[0.95]">
                  {kit.name}
                </h3>
                <span className="text-xs font-bold text-cc-lav-deep">
                  {kit.jamaicaMeaning}
                </span>

                <p className="mt-3 mb-1.5 text-sm font-semibold italic leading-snug text-cc-plum">
                  &ldquo;{kit.tagline}&rdquo;
                </p>
                <p className="mb-4 text-[13.5px] font-semibold leading-relaxed text-[#5a4a6a]">
                  {kit.description}
                </p>

                {/* Dashed divider + count */}
                <div className="flex items-baseline gap-2 border-t-2 border-dashed border-cc-lav pt-4">
                  <span className="font-heading text-[28px]">
                    {kitProducts.length} products
                  </span>
                  <span className="font-heading text-[13px] text-cc-wa">
                    &middot; Save 10%
                  </span>
                </div>

                {/* Price */}
                <div className="mt-3 flex flex-wrap items-baseline gap-2">
                  <span className="font-heading text-2xl text-cc-plum">
                    {formatPrice(kit.price)}
                  </span>
                  {savings !== null && kit.comparePrice && (
                    <span className="text-sm font-semibold text-[#5a4a6a] line-through">
                      {formatPrice(kit.comparePrice)}
                    </span>
                  )}
                </div>
                {savings !== null && (
                  <p className="mt-1 text-xs font-semibold text-[#5a4a6a]">
                    You save {formatPrice(savings)} vs. buying individually
                  </p>
                )}

                {/* What's inside */}
                <h5 className="font-heading mt-5 mb-2.5 text-[11px] uppercase text-cc-lav-deep">
                  What&apos;s inside
                </h5>
                <ul className="mb-6 grid flex-1 list-none gap-2.5">
                  {kitProducts.map((product) => (
                    <li
                      key={product.slug}
                      className="flex gap-2.5 text-[13.5px] font-semibold leading-snug text-[#3a2e4a]"
                    >
                      <span className="flex-none" style={{ color: style.dot }}>
                        &#9670;
                      </span>
                      <Link
                        href={`/products/${product.slug}`}
                        className="hover:text-cc-plum hover:underline"
                      >
                        {product.name}
                      </Link>
                    </li>
                  ))}
                </ul>

                {/* CTAs — real add-to-cart + WhatsApp */}
                <div className="mt-auto flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      addItem(kitLine(kit));
                    }}
                    className={`cc-btn ${style.btn} w-full justify-center`}
                  >
                    🛍️ Add kit to cart
                  </button>
                  <a
                    href={whatsappLink(`I'm interested in the ${kit.name} kit`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-heading inline-flex w-full items-center justify-center gap-2 text-[12px] uppercase text-cc-plum hover:underline"
                  >
                    💬 Order this kit on WhatsApp
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Custom kit band */}
      <section className="px-6 pt-8 pb-[70px]">
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-7 rounded-[26px] border-[3px] border-cc-ink bg-cc-lav p-10 shadow-[8px_8px_0_#1A1020] md:grid-cols-[1fr_auto]">
          <div>
            <h2 className="font-heading text-[clamp(26px,3.6vw,40px)] uppercase leading-[0.95] tracking-[-0.02em]">
              Want a kit built around your booth?
            </h2>
            <p className="mt-3 max-w-[560px] text-base font-bold text-cc-plum">
              Mix and match any products into a custom bundle. Tell DeeDee your
              budget and what you sell &mdash; we&apos;ll price it with your 10%
              kit discount.
            </p>
          </div>
          <a
            href={whatsappLink('Build me a custom vendor kit')}
            target="_blank"
            rel="noopener noreferrer"
            className="cc-btn cc-btn-wa whitespace-nowrap justify-center"
          >
            💬 Build a custom kit
          </a>
        </div>
      </section>
    </div>
  );
}
