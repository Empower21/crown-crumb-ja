'use client';

import { useState, FormEvent } from 'react';
import { whatsappLink, openWhatsApp } from '@/lib/utils';

const FOLLOWUP_MSG = 'Hi Crown Crumb! I just submitted a contact form and wanted to follow up.';

const PRODUCT_INTERESTS = [
  'Display & Signage',
  'Packaging Solutions',
  'Baking Supplies',
  'Digital Tools',
  'Vendor Kit — Likkle But Tallawah (Beginner)',
  'Vendor Kit — Run Di Vibes (Intermediate)',
  'Vendor Kit — Big Tings A Gwaan (Expert)',
  'Bulk Order',
  'Other',
];

const LABEL = 'flex flex-col gap-1.5 font-heading text-[11px] uppercase text-cc-lav-deep';
const FIELD =
  'text-[15px] font-semibold text-cc-ink px-3.5 py-3 border-[3px] border-cc-ink rounded-[12px] bg-white placeholder:text-[#9a8faa] focus:outline-none focus:shadow-[3px_3px_0_#C9BCEF]';

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [name, setName] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);

    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setSending(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-[26px] border-[3px] border-cc-ink bg-cc-cream p-8 shadow-[8px_8px_0_#C9BCEF]">
        <div className="px-2.5 py-[30px] text-center">
          <div className="mx-auto mb-[18px] flex h-[84px] w-[84px] items-center justify-center rounded-full border-[3px] border-cc-ink bg-cc-lime text-[42px]">
            🎉
          </div>
          <h3 className="font-heading text-2xl uppercase leading-none text-cc-ink">
            Likkle bit a patience!
          </h3>
          <p className="mx-auto mt-3 mb-[22px] max-w-[360px] text-[15px] font-semibold leading-relaxed text-[#5a4a6a]">
            Thanks {name || 'friend'} — your message reached us. We usually reply within a day.
            Want it faster? Tap below to continue on WhatsApp.
          </p>
          <a
            href={whatsappLink(FOLLOWUP_MSG)}
            onClick={openWhatsApp(FOLLOWUP_MSG)}
            target="_blank"
            rel="noopener noreferrer"
            className="cc-btn cc-btn-wa"
          >
            💬 Continue on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[26px] border-[3px] border-cc-ink bg-cc-cream p-8 shadow-[8px_8px_0_#C9BCEF]"
    >
      <h2 className="mb-[18px] font-heading text-xl uppercase text-cc-ink">Send a message</h2>

      <div className="flex flex-col gap-4">
        <label htmlFor="name" className={LABEL}>
          Your name
          <input
            id="name"
            name="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Shanice Brown"
            className={FIELD}
          />
        </label>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label htmlFor="email" className={LABEL}>
            Email
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@email.com"
              className={FIELD}
            />
          </label>
          <label htmlFor="parish" className={LABEL}>
            Parish
            <input id="parish" name="parish" placeholder="e.g. St. Andrew" className={FIELD} />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label htmlFor="phone" className={LABEL}>
            Phone
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+1 876 XXX XXXX"
              className={FIELD}
            />
          </label>
          <label htmlFor="business" className={LABEL}>
            Business name
            <input
              id="business"
              name="business"
              placeholder="Your bakery or business"
              className={FIELD}
            />
          </label>
        </div>

        <label htmlFor="interest" className={LABEL}>
          What are you after?
          <select id="interest" name="interest" required className={FIELD} defaultValue="">
            <option value="" disabled>
              Select a category
            </option>
            {PRODUCT_INTERESTS.map((pi) => (
              <option key={pi} value={pi}>
                {pi}
              </option>
            ))}
          </select>
        </label>

        <label htmlFor="message" className={LABEL}>
          How can we help?
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            placeholder="Tell us what you sell and what you need…"
            className={`${FIELD} resize-y`}
          />
        </label>

        <button type="submit" disabled={sending} className="cc-btn cc-btn-lime disabled:opacity-50">
          {sending ? 'Sending…' : 'Send message →'}
        </button>
      </div>
    </form>
  );
}
