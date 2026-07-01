import Link from 'next/link';
import { vendorKits } from '@/data/vendor-kits';
import { products } from '@/data/products';

const productName = new Map(products.map((p) => [p.slug, p.name]));

const tierLabel: Record<string, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  expert: 'Expert',
};

// Per-card neo-brutalist accents, keyed by position (matches finalized design).
const cardStyles = [
  { shadow: '#C9BCEF', btnBg: '#CCFF00', btnColor: '#1A1020' },
  { shadow: '#CCFF00', btnBg: '#25D366', btnColor: '#ffffff' },
  { shadow: '#FF5DA2', btnBg: '#CCFF00', btnColor: '#1A1020' },
];

export function VendorKitsPreview() {
  return (
    <section className="bg-cc-plum border-y-4 border-cc-ink text-cc-cream py-16 px-6">
      <div className="max-w-[1180px] mx-auto">
        <div className="mb-9">
          <span className="font-heading text-xs uppercase tracking-[0.05em] text-cc-pink">
            Curated Bundles
          </span>
          <h2 className="font-heading uppercase text-[clamp(34px,5vw,50px)] leading-[0.92] tracking-[-0.02em] text-cc-lime mt-1.5">
            Pick yuh kit
          </h2>
          <p className="font-bold max-w-[460px] mt-3 text-cc-lav">
            Three bundles — from yuh first market day to a full pop-up empire. Every kit saves 10%.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {vendorKits.map((kit, i) => {
            const style = cardStyles[i] ?? cardStyles[0];
            const popular = i === 1;
            const savePct =
              kit.comparePrice && kit.price
                ? Math.round((1 - kit.price / kit.comparePrice) * 100)
                : 10;
            const highlights = kit.includedProductSlugs
              .slice(0, 3)
              .map((slug) => productName.get(slug) ?? slug);

            return (
              <div
                key={kit.slug}
                className="relative bg-cc-cream text-cc-ink border-[3px] border-cc-ink rounded-[24px] p-7 flex flex-col transition-transform duration-200 hover:-translate-x-[3px] hover:-translate-y-[3px]"
                style={{ boxShadow: `7px 7px 0 ${style.shadow}` }}
              >
                {popular && (
                  <span className="absolute -top-3.5 right-5 bg-cc-pink text-white font-heading text-[11px] uppercase px-3.5 py-1.5 rounded-full border-2 border-cc-ink rotate-[4deg]">
                    Most Popular
                  </span>
                )}
                <span className="font-heading text-xs uppercase text-cc-pink">
                  {tierLabel[kit.tier]}
                </span>
                <h3 className="font-heading text-[25px] uppercase leading-[0.95] mt-1.5 mb-1">
                  {kit.name}
                </h3>
                <p className="text-[13px] font-semibold italic text-cc-lav-deep mb-3.5">
                  “{kit.tagline}”
                </p>
                <span className="font-heading text-[15px] text-cc-plum">
                  {kit.includedProductSlugs.length} products · Save {savePct}%
                </span>
                <ul className="list-none my-4 grid gap-2.5 flex-1">
                  {highlights.map((item) => (
                    <li
                      key={item}
                      className="text-sm font-semibold flex gap-2.5 text-[#5a4a6a]"
                    >
                      <span className="text-cc-lav-deep">●</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/vendor-kits#${kit.slug}`}
                  className="cc-btn text-[13px]"
                  style={{ background: style.btnBg, color: style.btnColor }}
                >
                  View kit →
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
