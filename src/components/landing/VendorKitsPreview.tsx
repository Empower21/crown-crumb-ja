'use client';

import Image from 'next/image';
import Link from 'next/link';
import { vendorKits } from '@/data/vendor-kits';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { ContainerScrollAnimation } from '@/components/ui/ContainerScrollAnimation';

// Brand-aligned tier banners (white text stays readable on each)
const tierColors = {
  beginner: 'from-[#6a5a9a] to-[#4a3a78]', // lavender-deep
  intermediate: 'from-[#34204A] to-[#241433]', // plum
  expert: 'from-[#c43d7a] to-[#8a2a55]', // pop-pink deep
};

const tierBadge = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  expert: 'Expert',
};

export function VendorKitsPreview() {
  return (
    <section className="py-20 px-4 bg-crown-dark-card">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <div className="text-center mb-12">
            <p className="text-crown-lime font-heading text-sm font-bold uppercase tracking-widest mb-3">
              Curated Bundles
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-crown-white">
              Vendor Kit Collections
            </h2>
            <p className="text-crown-muted mt-3 max-w-xl mx-auto">
              Three tiers built for every stage of the vendor journey &mdash; from first market to full festival anchor.
            </p>
          </div>
        </AnimatedSection>

        <ContainerScrollAnimation>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {vendorKits.map((kit, i) => (
              <AnimatedSection key={kit.slug} delay={i * 120}>
              <Link href={`/vendor-kits#${kit.slug}`} className="group block h-full">
                <div className="bg-crown-dark-card rounded-2xl overflow-hidden border-[3px] border-cc-ink shadow-[6px_6px_0_rgba(36,20,51,0.18)] group-hover:shadow-[10px_10px_0_rgba(36,20,51,0.26)] group-hover:-translate-y-1.5 transition-all duration-200 h-full flex flex-col">
                  <div className={`relative h-48 bg-gradient-to-br ${tierColors[kit.tier]} p-6 flex flex-col justify-end`}>
                    <div className="absolute inset-0 overflow-hidden">
                      <Image
                        src={kit.image}
                        alt={kit.name}
                        fill
                        className="object-cover opacity-30 group-hover:opacity-40 transition-opacity"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                    <div className="relative z-10">
                      <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-white/60 bg-white/10 border border-white/20 px-3 py-1 rounded-full mb-3">
                        {tierBadge[kit.tier]} Package
                      </span>
                      <h3 className="font-heading text-2xl font-bold text-white leading-tight">
                        {kit.name}
                      </h3>
                      <p className="text-xs text-white/60 mt-1 italic">{kit.jamaicaMeaning}</p>
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-xs italic text-crown-muted mb-3">&ldquo;{kit.tagline}&rdquo;</p>
                    <p className="text-sm text-crown-muted leading-relaxed flex-1">
                      {kit.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-xs text-crown-muted">
                        {kit.includedProductSlugs.length} products
                      </span>
                      {kit.comparePrice && kit.price && kit.comparePrice > kit.price && (
                        <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-crown-lime/15 border border-crown-lime/40 text-crown-lime font-bold">
                          Save {Math.round((1 - kit.price / kit.comparePrice) * 100)}%
                        </span>
                      )}
                      <span className="text-sm font-bold text-crown-lime group-hover:underline">
                        View Kit &rarr;
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </AnimatedSection>
            ))}
          </div>
        </ContainerScrollAnimation>
      </div>
    </section>
  );
}
