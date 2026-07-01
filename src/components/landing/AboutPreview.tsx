import Image from 'next/image';
import Link from 'next/link';

export function AboutPreview() {
  return (
    <section className="py-[70px] px-6">
      <div className="max-w-[1180px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="relative -rotate-[1.4deg] border-4 border-cc-ink rounded-[26px] overflow-hidden shadow-[10px_10px_0_#C9BCEF]">
          <div className="relative w-full aspect-[4/3]">
            <Image
              src="/products/customers/popup-booth.jpg"
              alt="Crown Crumb pop-up display"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <span className="absolute bottom-3.5 left-3.5 font-heading text-[11px] uppercase bg-cc-plum text-cc-lime px-3 py-1.5 rounded-full border-2 border-cc-ink">
            Real pop-up setup
          </span>
        </div>

        <div>
          <span className="font-heading text-xs uppercase tracking-[0.05em] text-cc-lav-deep">
            The Story
          </span>
          <h2 className="font-heading uppercase text-[clamp(30px,4.4vw,44px)] leading-[0.95] tracking-[-0.02em] mt-2 mb-4">
            Cloud engineer by day.
            <br />
            Artisan baker by passion.
          </h2>
          <p className="font-semibold text-base leading-relaxed text-[#5a4a6a] mb-6">
            Crown Crumb JA was born from Danielle Lawrence&apos;s love for baking and her
            frustration with the lack of quality pop-up supplies in Jamaica. As a cloud
            engineer she knew how to build systems; as a baker she knew what vendors
            actually needed. The result? A one-stop shop for every pop-up dreamer in Kingston.
          </p>
          <Link href="/about" className="cc-btn" style={{ background: '#FF5DA2', color: '#fff' }}>
            Read Danielle&apos;s story →
          </Link>
        </div>
      </div>
    </section>
  );
}
