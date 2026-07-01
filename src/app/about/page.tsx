import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About',
  description:
    "Crown Crumb JA was born from Danielle Lawrence's love for baking and her frustration with the lack of quality pop-up supplies in Jamaica. Cloud engineer by day, artisan baker by passion.",
};

const VALUES: {
  title: string;
  desc: string;
  icon: string;
  color: string;
  shadow: string;
}[] = [
  {
    title: 'Made for Jamaica',
    desc: 'Priced in JMD, delivered to every parish, and built for the realities of island markets — sea breeze and all.',
    icon: '🇯🇲',
    color: '#CCFF00',
    shadow: '#C9BCEF',
  },
  {
    title: 'Hand-Made Quality',
    desc: 'From sealed Hand Made bags to burnt-wood risers, we pick products that make your goods look artisan.',
    icon: '✦',
    color: '#FF5DA2',
    shadow: '#CCFF00',
  },
  {
    title: 'Vendor-First',
    desc: 'Every kit is shaped by real feedback from bakers and pop-up vendors using the gear at markets weekly.',
    icon: '🤝',
    color: '#8FE3C4',
    shadow: '#FF5DA2',
  },
  {
    title: 'Likkle But Tallawah',
    desc: 'We help small vendors punch above their weight with setups that look like a much bigger operation.',
    icon: '👑',
    color: '#C9BCEF',
    shadow: '#241433',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section
        className="border-b-[3px] border-cc-ink px-6 py-14"
        style={{
          background:
            'radial-gradient(120% 100% at 50% 0%, #E7DEFA 0%, #C9BCEF 60%, #B8A9E8 100%)',
        }}
      >
        <div className="mx-auto grid max-w-[1180px] items-center gap-11 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <span className="cc-kick -rotate-2 text-xs">The story</span>
            <h1 className="mt-4 mb-4 font-heading text-[clamp(34px,5.4vw,64px)] uppercase leading-[.9] tracking-[-.03em] text-cc-plum">
              Cloud engineer by day. Artisan baker by passion.
            </h1>
            <p className="max-w-[520px] text-[17px] font-semibold leading-relaxed text-cc-plum">
              Crown Crumb JA was born from Danielle Lawrence&apos;s love for
              baking and her frustration with the lack of quality pop-up
              supplies in Jamaica.
            </p>
          </div>

          {/* Founder card — real pop-up booth photo, brutalist frame */}
          <div className="relative mx-auto w-full max-w-[420px] rotate-[1.6deg] overflow-hidden rounded-[26px] border-4 border-cc-ink shadow-[10px_10px_0_#FF5DA2]">
            <div className="relative aspect-[4/5] w-full">
              <Image
                src="/products/customers/popup-booth.jpg"
                alt="Danielle Lawrence's Crown Crumb pop-up booth at a Kingston market"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 420px"
                priority
              />
              <span className="absolute bottom-3 left-3 inline-block rounded-md border-2 border-cc-ink bg-cc-cream px-2.5 py-1 font-heading text-[11px] uppercase text-cc-plum shadow-[3px_3px_0_#1A1020]">
                Danielle · Founder
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Story ────────────────────────────────────────────── */}
      <section className="bg-cc-cream px-6 py-16">
        <div className="mx-auto max-w-[760px]">
          <h2 className="mb-5 font-heading text-[clamp(28px,4vw,42px)] uppercase leading-[.95] tracking-[-.02em] text-cc-ink">
            From spreadsheets to sprinkles
          </h2>
          <p className="mb-[18px] text-[17px] font-semibold leading-[1.7] text-[#3a2e4a]">
            As a cloud engineer, Danielle knew how to build systems. As a baker,
            she knew exactly what vendors needed when they showed up to a market
            at 6am with trays of cupcakes and nowhere proper to display them. The
            two worlds collided into one idea: a single shop that equips every
            pop-up dreamer in Jamaica with the tools to look — and sell — like a
            pro.
          </p>
          <p className="mb-[18px] text-[17px] font-semibold leading-[1.7] text-[#3a2e4a]">
            Crown Crumb started with the basics — chalkboard stands, dome
            containers, sealed Hand Made bags — sourced and tested at real
            markets across Kingston. Today it spans display fixtures, packaging,
            baking supplies, cold chain, digital tools, and full canopy setups,
            all delivered islandwide and priced in JMD.
          </p>
          <p className="text-[17px] font-semibold leading-[1.7] text-[#3a2e4a]">
            The mission stays the same:{' '}
            <strong className="text-cc-ink">likkle but tallawah</strong> — help
            small vendors punch above their weight, one beautifully-set table at
            a time.
          </p>
        </div>
      </section>

      {/* ── What we stand for ────────────────────────────────── */}
      <section className="border-y-4 border-cc-ink bg-cc-plum px-6 py-[62px]">
        <div className="mx-auto max-w-[1180px]">
          <h2 className="mb-8 text-center font-heading text-[clamp(28px,4vw,44px)] uppercase leading-[.95] tracking-[-.02em] text-cc-lime">
            What we stand for
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="flex flex-col gap-2.5 rounded-[20px] border-[3px] border-cc-ink bg-cc-cream p-6 transition-transform hover:-translate-y-1.5"
                style={{ boxShadow: `6px 6px 0 ${v.shadow}` }}
              >
                <span
                  className="flex h-[54px] w-[54px] items-center justify-center rounded-[13px] border-[3px] border-cc-ink text-[28px]"
                  style={{ background: v.color }}
                >
                  {v.icon}
                </span>
                <h3 className="font-heading text-[17px] uppercase leading-none text-cc-ink">
                  {v.title}
                </h3>
                <p className="text-[13.5px] font-semibold leading-[1.45] text-[#5a4a6a]">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Founder quote ────────────────────────────────────── */}
      <section className="bg-cc-cream px-6 py-16">
        <div className="mx-auto max-w-[900px] rounded-[26px] border-[3px] border-cc-ink bg-cc-lime p-11 text-center shadow-[9px_9px_0_#1A1020]">
          <p className="font-heading text-[clamp(22px,3.4vw,34px)] uppercase leading-[1.05] tracking-[-.02em] text-cc-ink">
            &ldquo;Mi build di systems by day, and mi build vendors up by
            passion. Crown Crumb is for every dreamer with a tray and a
            vision.&rdquo;
          </p>
          <p className="mt-[18px] text-[15px] font-extrabold text-cc-plum">
            — Danielle Lawrence, Founder · Kingston, Jamaica
          </p>
        </div>
      </section>

      {/* ── CTA band ─────────────────────────────────────────── */}
      <section className="border-y-[3px] border-cc-ink bg-cc-lav px-6 py-[50px] text-center">
        <h2 className="font-heading text-[clamp(26px,3.6vw,40px)] uppercase leading-[.95] tracking-[-.02em] text-cc-ink">
          Ready to set up like a pro?
        </h2>
        <div className="mt-[22px] flex flex-wrap justify-center gap-3.5">
          <Link href="/products" className="cc-btn cc-btn-cream">
            Shop products →
          </Link>
          <Link
            href="/events"
            className="cc-btn"
            style={{ background: '#FF5DA2', color: '#fff' }}
          >
            See upcoming events
          </Link>
        </div>
      </section>
    </>
  );
}
