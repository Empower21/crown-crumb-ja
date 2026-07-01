import Link from 'next/link';
import { categories } from '@/data/categories';
import type { CategorySlug } from '@/types';

// Compact icon-tile treatment: each category gets an emoji + colored tile
// that matches the finalized home design (no photo-background cards here).
const tileMap: Record<CategorySlug, { emoji: string; color: string }> = {
  'display-signage': { emoji: '🪧', color: '#C9BCEF' },
  packaging: { emoji: '🛍️', color: '#CCFF00' },
  'baking-supplies': { emoji: '🧁', color: '#FF5DA2' },
  'digital-tools': { emoji: '📱', color: '#8FE3C4' },
  'cold-chain': { emoji: '🧊', color: '#8FE3C4' },
  'canopy-tents': { emoji: '⛺', color: '#C9BCEF' },
  'vendor-kits': { emoji: '🎁', color: '#CCFF00' },
};

export function CategoryShowcase() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-[1180px] mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-3 mb-9">
          <div>
            <span className="font-heading text-xs uppercase tracking-[0.05em] text-cc-lav-deep">
              What We Offer
            </span>
            <h2 className="font-heading uppercase text-[clamp(34px,5vw,50px)] leading-[0.92] tracking-[-0.02em] mt-1.5">
              Everything for
              <br />
              your pop-up
            </h2>
          </div>
          <Link
            href="/products"
            className="font-extrabold text-sm uppercase border-b-[3px] border-cc-lime pb-[3px] text-cc-ink"
          >
            View all products →
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat) => {
            const tile = tileMap[cat.slug];
            const href =
              cat.slug === 'vendor-kits'
                ? '/vendor-kits'
                : `/products?category=${cat.slug}`;

            return (
              <Link
                key={cat.slug}
                href={href}
                className="group bg-cc-cream border-[3px] border-cc-ink rounded-[20px] p-[22px] shadow-[5px_5px_0_rgba(36,20,51,0.2)] flex flex-col gap-2.5 min-h-[172px] transition-all duration-200 hover:-translate-y-1.5 hover:shadow-[9px_9px_0_rgba(36,20,51,0.28)]"
              >
                <span
                  className="w-[54px] h-[54px] rounded-[13px] border-[3px] border-cc-ink flex items-center justify-center text-[28px]"
                  style={{ background: tile.color }}
                >
                  {tile.emoji}
                </span>
                <h3 className="font-heading text-[17px] uppercase leading-none text-cc-ink">
                  {cat.name}
                </h3>
                <p className="text-[13px] font-semibold text-[#5a4a6a] leading-snug line-clamp-3">
                  {cat.description}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
