import { products } from '@/data/products';
import { ProductCard } from '@/components/products/ProductCard';

const featured = products.slice(0, 6);

export function FeaturedProducts() {
  return (
    <section className="pt-2 pb-16 px-6">
      <div className="max-w-[1180px] mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-3 mb-9">
          <div>
            <span className="font-heading text-xs uppercase tracking-[0.05em] text-cc-lav-deep">
              Top Picks
            </span>
            <h2 className="font-heading uppercase text-[clamp(34px,5vw,50px)] leading-[0.92] tracking-[-0.02em] mt-1.5">
              Popular Products
            </h2>
          </div>
          <span className="font-bold text-sm text-[#5a4a6a]">
            All prices in JMD (J$)
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
