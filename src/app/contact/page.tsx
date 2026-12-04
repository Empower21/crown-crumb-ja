import type { Metadata } from 'next';
import { ContactForm } from '@/components/contact/ContactForm';
import { whatsappLink } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Crown Crumb JA for bulk orders, event partnerships, and product inquiries. Based in Kingston, Jamaica.',
};

// Raining cookies: [leftPct, fontSize, durationS, delayS]
const COOKIES: [number, number, number, number][] = [
  [6, 30, 7, -0.4], [15, 22, 9, -3.1], [24, 36, 6.2, -1.7], [33, 24, 8.4, -5],
  [42, 32, 7.6, -2.3], [51, 20, 9.6, -6.2], [60, 34, 6.6, -0.9], [69, 26, 8.8, -4.1],
  [78, 30, 7.2, -2.8], [87, 22, 9.2, -1.2], [94, 34, 6.8, -5.6],
];

// Swaying flower row: [emoji, durationS, delayS]
const FLOWERS: [string, number, number][] = [
  ['🌸', 3.6, -0.2], ['🌼', 4.2, -1.1], ['🌷', 3.2, -0.6], ['🌻', 4.6, -1.8],
  ['🌸', 3.8, -0.4], ['💐', 4, -2.2], ['🌷', 3.4, -0.9], ['🌼', 4.4, -1.4],
  ['🌻', 3.6, -2.6], ['🌸', 4.2, -0.7], ['🌷', 3.2, -1.9], ['🌼', 4.6, -0.3],
  ['🌻', 3.8, -2.4],
];

const CONTACTS: {
  label: string;
  value: string;
  icon: string;
  color: string;
  href?: string;
  external?: boolean;
}[] = [
  {
    label: 'Email',
    value: 'crowncrumb@outlook.com',
    icon: '✉️',
    color: '#CCFF00',
    href: 'mailto:crowncrumb@outlook.com',
  },
  { label: 'Based in', value: 'Kingston, Jamaica', icon: '📍', color: '#C9BCEF' },
  {
    label: 'Instagram',
    value: '@crowncrumbja',
    icon: '📸',
    color: '#FF5DA2',
    href: 'https://instagram.com/crowncrumbja',
    external: true,
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative overflow-hidden border-b-[3px] border-cc-ink px-6 pt-[66px] pb-[74px] text-center"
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
          className="pointer-events-none absolute -left-2.5 -right-2.5 -bottom-2 z-[2] flex items-end justify-between text-[34px] leading-none h-[52px]"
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

        <span className="cc-kick relative z-[3] -rotate-2">💬 Talk to us</span>
        <h1
          className="relative z-[3] font-heading uppercase text-cc-plum mt-[18px] mb-3"
          style={{ fontSize: 'clamp(38px,6.4vw,72px)', lineHeight: 0.9, letterSpacing: '-0.03em' }}
        >
          Get in touch
        </h1>
        <p className="relative z-[3] mx-auto max-w-[560px] text-[17px] font-semibold text-cc-plum">
          Questions, custom kits, or a quote for your business — DeeDee replies fastest on
          WhatsApp, but the form works too.
        </p>
      </section>

      {/* Body */}
      <section className="px-6 pt-14 pb-[70px]">
        <div className="mx-auto grid max-w-[1100px] grid-cols-1 items-start gap-[30px] lg:grid-cols-[1.1fr_0.9fr]">
          {/* LEFT: form card */}
          <ContactForm />

          {/* RIGHT: info stack */}
          <div className="flex flex-col gap-[18px]">
            {/* WhatsApp card */}
            <a
              href={whatsappLink('Hi Crown Crumb!')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-[22px] border-[3px] border-cc-ink bg-cc-wa p-[26px] text-cc-ink shadow-[7px_7px_0_#1A1020] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[9px_9px_0_#1A1020]"
            >
              <span className="flex h-[52px] w-[52px] flex-none items-center justify-center rounded-full bg-white text-[26px] text-cc-wa">
                💬
              </span>
              <div>
                <div className="font-heading text-lg uppercase leading-none">
                  Order pon WhatsApp
                </div>
                <div className="mt-1 text-[13px] font-bold opacity-90">
                  Fastest reply · tap to open the chat
                </div>
              </div>
            </a>

            {/* Contact details card */}
            <div className="flex flex-col gap-4 rounded-[22px] border-[3px] border-cc-ink bg-cc-cream p-[26px] shadow-[7px_7px_0_#FF5DA2]">
              {CONTACTS.map((c) => {
                const inner = (
                  <>
                    <span
                      className="flex h-[46px] w-[46px] flex-none items-center justify-center rounded-[12px] border-[3px] border-cc-ink text-[22px]"
                      style={{ background: c.color }}
                    >
                      {c.icon}
                    </span>
                    <div>
                      <div className="font-heading text-xs uppercase text-cc-lav-deep">
                        {c.label}
                      </div>
                      <div className="text-[15px] font-bold text-cc-ink">{c.value}</div>
                    </div>
                  </>
                );
                if (c.href) {
                  return (
                    <a
                      key={c.label}
                      href={c.href}
                      {...(c.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="flex items-center gap-3.5"
                    >
                      {inner}
                    </a>
                  );
                }
                return (
                  <div key={c.label} className="flex items-center gap-3.5">
                    {inner}
                  </div>
                );
              })}
            </div>

            {/* Good to know card */}
            <div className="rounded-[22px] border-[3px] border-cc-ink bg-cc-plum p-6 text-cc-lav shadow-[7px_7px_0_#CCFF00]">
              <h2 className="mb-3 font-heading text-[13px] uppercase text-cc-lime">
                Good to know
              </h2>
              <p className="mb-2 text-sm font-semibold leading-relaxed">
                🚚 Islandwide delivery across every parish.
              </p>
              <p className="mb-2 text-sm font-semibold leading-relaxed">
                💳 Bank deposit (NCB / Scotiabank) &amp; online payment.
              </p>
              <p className="text-sm font-semibold leading-relaxed">
                🇯🇲 All prices in JMD (J$).
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
