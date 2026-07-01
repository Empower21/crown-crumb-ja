'use client';

import { useRef, type CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'motion/react';
import { whatsappLink } from '@/lib/utils';

/*
  Mockup-f "Yard Motion" hero, kept faithful to the brand kit:
  lavender radial gradient, kicker pill, the crowned bear in a neo-brutalist
  circular portal (ink border + lime ring + hard offset shadow), a pink
  spinning "FRESH OUTTA YAAD" badge, drifting garnish emojis, subhead + CTAs.

  The only change from the static mockup: the CROWN CRUMB wordmark is arched
  around the portal — "CROWN" on a top semicircle, "CRUMB" on a bottom one —
  via SVG textPath, instead of sitting as straight stacked text behind the bear.
  (The mockup used a looping bear video; we use the dancing bear PNG.)
*/
const GARNISH: { e: string; pos: CSSProperties; delay: string }[] = [
  { e: '🍪', pos: { top: '6%', left: '4%' }, delay: '0s' },
  { e: '✨', pos: { top: '12%', right: '4%' }, delay: '-0.8s' },
  { e: '🍃', pos: { bottom: '12%', left: '6%' }, delay: '-1.6s' },
  { e: '🫐', pos: { bottom: '8%', right: '6%' }, delay: '-2.2s' },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[88vh] flex flex-col items-center justify-center overflow-hidden px-4 py-12"
      style={{
        background:
          'radial-gradient(120% 100% at 50% 0%, #E7DEFA 0%, #C9BCEF 46%, #B8A9E8 100%)',
      }}
    >
      {/* Kicker pill */}
      <motion.span
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="cc-kick mb-6 -rotate-2"
      >
        🇯🇲 Fresh outta yaad · Islandwide
      </motion.span>

      {/* Collision: arched wordmark + bear portal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative w-[min(88vw,500px)] aspect-square mx-auto"
      >
        {/* Arched wordmark (z-0, around the circle) */}
        <svg
          viewBox="0 0 600 600"
          className="absolute inset-0 w-full h-full z-0 pointer-events-none"
          aria-label="Crown Crumb"
        >
          <defs>
            {/* top semicircle (left→right over the top): CROWN, upright */}
            <path id="cc-arc-top" fill="none" d="M 50,300 A 250,250 0 0 1 550,300" />
            {/* bottom semicircle (left→right through the bottom): CRUMB, upright */}
            <path id="cc-arc-bottom" fill="none" d="M 50,300 A 250,250 0 0 0 550,300" />
          </defs>
          <text
            fill="#FFFFFF"
            stroke="#1A1020"
            strokeWidth="5"
            paintOrder="stroke"
            style={{
              fontFamily: 'var(--font-archivo-black), sans-serif',
              fontSize: 84,
              letterSpacing: 6,
            }}
          >
            <textPath href="#cc-arc-top" startOffset="50%" textAnchor="middle">
              CROWN
            </textPath>
          </text>
          <text
            fill="#CCFF00"
            stroke="#1A1020"
            strokeWidth="5"
            paintOrder="stroke"
            style={{
              fontFamily: 'var(--font-archivo-black), sans-serif',
              fontSize: 84,
              letterSpacing: 6,
            }}
          >
            <textPath href="#cc-arc-bottom" startOffset="50%" textAnchor="middle">
              CRUMB
            </textPath>
          </text>
        </svg>

        {/* Bear portal (z-10): ink border + lime ring + hard offset shadow */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[44%] aspect-square rounded-full z-10"
          style={{
            border: '5px solid var(--cc-ink)',
            boxShadow: '10px 12px 0 var(--cc-ink), 0 0 0 12px var(--cc-lime)',
            background:
              'radial-gradient(circle at 50% 38%, #FBF7EE 0%, #EDE3CF 70%, #DCCFB3 100%)',
          }}
        />

        {/* Dancing bear (z-20): centered, pokes slightly out of the portal */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[44%] z-20"
          style={{ aspectRatio: '291 / 440' }}
        >
          <div className="cc-dance relative w-full h-full">
            <Image
              src="/bear-body.png"
              alt="Crown Crumb mascot bear"
              fill
              priority
              sizes="(max-width: 768px) 40vw, 220px"
              className="object-contain drop-shadow-[0_10px_12px_rgba(36,20,51,0.35)]"
            />
          </div>
        </div>

        {/* Pink spinning badge (z-30), upper-right of the portal */}
        <div className="absolute z-30" style={{ top: '11%', left: '66%' }}>
          <div className="w-[88px] h-[88px] sm:w-[104px] sm:h-[104px] rounded-full bg-cc-pink text-white border-[3px] border-cc-ink flex items-center justify-center text-center font-heading text-[11px] sm:text-xs uppercase animate-[spin_9s_linear_infinite] leading-tight">
            Fresh
            <br />
            Outta
            <br />
            Yaad ★
          </div>
        </div>

        {/* Drifting garnishes (z-30) */}
        {GARNISH.map((g, i) => (
          <span
            key={i}
            className="absolute z-30 animate-float select-none text-[clamp(26px,3.6vw,44px)] drop-shadow-[0_6px_8px_rgba(36,20,51,0.25)]"
            style={{ ...g.pos, animationDelay: g.delay }}
            aria-hidden
          >
            {g.e}
          </span>
        ))}
      </motion.div>

      {/* Subhead + CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="relative z-40 text-center max-w-xl mx-auto mt-6"
      >
        <p className="text-base sm:text-lg font-semibold text-cc-plum mb-5">
          Premium packaging, display fixtures &amp; curated vendor kits — built for
          Jamaica&apos;s bakers and pop-up dreamers.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="/vendor-kits" className="cc-btn cc-btn-lime">
            Shop the kits →
          </Link>
          <a
            href={whatsappLink('Chat with DeeDee')}
            target="_blank"
            rel="noopener noreferrer"
            className="cc-btn cc-btn-wa"
          >
            💬 Chat with DeeDee
          </a>
        </div>
      </motion.div>
    </section>
  );
}
