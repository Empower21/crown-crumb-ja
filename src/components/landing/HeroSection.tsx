'use client';

import { useRef, useEffect, type CSSProperties } from 'react';
import Link from 'next/link';

/*
  Home hero — faithful port of "Crown Crumb Home.dc.html":
  lavender field, raining cookies, swaying flower row along the bottom, a kicker
  pill, then the collision piece — a rotating CROWN/CRUMB wordmark ring around a
  neon-ringed circular portal holding the animated bear video, with a mouse
  parallax tilt. Subhead + "Shop Products" / "Our Story" CTAs beneath.
*/

// Raining cookies: [leftPct, fontSize, durationS, delayS]
const COOKIES: [number, number, number, number][] = [
  [4, 30, 11, -0.6], [12, 22, 14, -5.2], [20, 36, 9.5, -2.7], [28, 24, 13, -8],
  [37, 28, 10.5, -3.6], [45, 20, 15, -9.4], [55, 34, 10, -1.3], [63, 24, 13.5, -6.5],
  [72, 30, 11.5, -4.2], [80, 22, 14.5, -2], [88, 36, 9.8, -7.3], [95, 26, 12.5, -0.9],
];

// Swaying flower row: [emoji, durationS, delayS]
const FLOWERS: [string, number, number][] = [
  ['🌸', 3.6, -0.2], ['🌼', 4.2, -1.1], ['🌷', 3.2, -0.6], ['🌻', 4.6, -1.8],
  ['🌸', 3.8, -0.4], ['💐', 4, -2.2], ['🌷', 3.4, -0.9], ['🌼', 4.4, -1.4],
  ['🌻', 3.6, -2.6], ['🌸', 4.2, -0.7], ['🌷', 3.2, -1.9], ['🌼', 4.6, -0.3],
  ['🌻', 3.8, -2.4], ['🌸', 4, -1.2], ['🌷', 3.4, -2.8],
];

const GARNISH: { e: string; pos: CSSProperties; dur: number }[] = [
  { e: '🍪', pos: { top: '8%', left: '2%' }, dur: 3.4 },
  { e: '🍃', pos: { bottom: '12%', left: '6%' }, dur: 4.2 },
  { e: '🫐', pos: { bottom: '16%', right: '4%' }, dur: 3.8 },
];

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);

  // Mouse-parallax tilt on the bear portal (skipped for reduced-motion).
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const hero = heroRef.current;
    const portal = portalRef.current;
    if (!hero || !portal) return;

    const onMove = (e: MouseEvent) => {
      const r = hero.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width / 2) / r.width;
      const dy = (e.clientY - r.top - r.height / 2) / r.height;
      portal.style.transition = 'transform .15s ease-out';
      portal.style.transform = `perspective(820px) rotateY(${dx * 18}deg) rotateX(${-dy * 15}deg) translateX(${dx * 24}px)`;
    };
    const onLeave = () => {
      portal.style.transition = 'transform .6s ease-out';
      portal.style.transform = '';
    };
    hero.addEventListener('mousemove', onMove);
    hero.addEventListener('mouseleave', onLeave);
    return () => {
      hero.removeEventListener('mousemove', onMove);
      hero.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative flex flex-col items-center justify-center overflow-hidden px-6 pt-10 pb-[70px] min-h-[820px]"
      style={{ background: '#B7A8E6' }}
    >
      {/* Raining cookies */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[1]">
        {COOKIES.map(([left, size, dur, delay], i) => (
          <span
            key={i}
            className="cc-rain-hero absolute top-0"
            style={{
              left: `${left}%`,
              fontSize: `${size}px`,
              animationDuration: `${dur}s`,
              animationDelay: `${delay}s`,
            }}
          >
            🍪
          </span>
        ))}
      </div>

      {/* Swaying flower row along the bottom */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-2 -right-2 -bottom-2 z-[1] flex items-end justify-between text-[38px] leading-none h-14"
      >
        {FLOWERS.map(([e, dur, delay], i) => (
          <span
            key={i}
            className="cc-sway"
            style={{ animationDuration: `${dur}s`, animationDelay: `${delay}s` }}
          >
            {e}
          </span>
        ))}
      </div>

      {/* Kicker pill */}
      <span className="cc-kick relative z-[6] mb-6 -rotate-2">
        🇯🇲 Fresh outta yaad · Islandwide
      </span>

      {/* Wordmark ring + bear portal */}
      <div className="relative z-[6] w-[min(560px,93vw)] aspect-square flex items-center justify-center">
        <svg
          viewBox="0 0 560 560"
          className="absolute inset-0 w-full h-full overflow-visible"
          aria-label="Crown Crumb"
        >
          <defs>
            <path id="ccArcTop" fill="none" d="M 26 328 A 254 254 0 0 1 534 328" />
            <path id="ccArcBot" fill="none" d="M 26 280 A 254 254 0 0 0 534 280" />
          </defs>
          <g>
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 280 280"
              to="360 280 280"
              dur="26s"
              repeatCount="indefinite"
            />
            <text
              fill="#FBF7EE"
              stroke="#1A1020"
              strokeWidth="3.5"
              paintOrder="stroke"
              style={{ fontFamily: 'var(--font-archivo-black), sans-serif', fontSize: 94, letterSpacing: -7 }}
            >
              <textPath href="#ccArcTop" startOffset="50%" textAnchor="middle">
                CROWN
              </textPath>
            </text>
            <text
              fill="#CCFF00"
              stroke="#1A1020"
              strokeWidth="3.5"
              paintOrder="stroke"
              style={{ fontFamily: 'var(--font-archivo-black), sans-serif', fontSize: 94, letterSpacing: 5 }}
            >
              <textPath href="#ccArcBot" startOffset="50%" textAnchor="middle">
                CRUMB
              </textPath>
            </text>
          </g>
        </svg>

        {/* Bear portal (parallax target) */}
        <div
          ref={portalRef}
          className="relative z-[2] w-[56%] aspect-square will-change-transform"
        >
          <div
            className="cc-float w-full h-full rounded-full overflow-hidden flex items-center justify-center"
            style={{
              border: '5px solid #1A1020',
              boxShadow: '9px 11px 0 #1A1020, 0 0 0 11px #CCFF00',
              background: '#cfc7bb',
            }}
          >
            <video
              src="/bear-hero.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover block"
            />
          </div>
        </div>

        {/* Floating garnishes */}
        {GARNISH.map((g, i) => (
          <span
            key={i}
            aria-hidden
            className="absolute text-[30px] select-none"
            style={{ ...g.pos, animation: `ccFloat ${g.dur}s ease-in-out infinite` }}
          >
            {g.e}
          </span>
        ))}
      </div>

      {/* Subhead + CTAs */}
      <div className="relative z-[6] text-center w-[min(580px,92%)] mt-8">
        <p className="text-lg font-semibold text-cc-plum mb-5">
          Premium packaging, display fixtures &amp; curated vendor kits — built for
          Jamaica&apos;s bakers and pop-up dreamers.
        </p>
        <div className="flex flex-wrap gap-3.5 justify-center">
          <Link href="/products" className="cc-btn cc-btn-lime">
            Shop Products →
          </Link>
          <Link href="/about" className="cc-btn cc-btn-cream">
            Our Story
          </Link>
        </div>
      </div>
    </section>
  );
}
