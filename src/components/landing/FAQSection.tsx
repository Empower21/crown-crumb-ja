'use client';

import { useState } from 'react';
import { faqItems } from '@/data/faq';

// The finalized home design surfaces these five questions (in this order).
const HOME_FAQ_QUESTIONS = [
  'What currency are your prices in?',
  'Do you deliver islandwide?',
  'How is delivery cost calculated?',
  'What payment methods do you accept?',
  'Can I get a custom quote for my business?',
];

const homeFaqs = HOME_FAQ_QUESTIONS.map((q) =>
  faqItems.find((f) => f.question === q)
).filter((f): f is (typeof faqItems)[number] => Boolean(f));

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-[70px] px-6">
      <div className="max-w-[820px] mx-auto">
        <div className="text-center mb-9">
          <span className="font-heading text-xs uppercase tracking-[0.05em] text-cc-lav-deep">
            Common Questions
          </span>
          <h2 className="font-heading uppercase text-[clamp(30px,4.4vw,44px)] leading-[0.95] tracking-[-0.02em] mt-1.5">
            Frequently asked questions
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {homeFaqs.map((item, i) => {
            const open = openIndex === i;
            return (
              <div
                key={item.question}
                className="bg-cc-cream border-[3px] border-cc-ink rounded-[16px] shadow-[4px_4px_0_rgba(36,20,51,0.16)] overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(open ? null : i)}
                  aria-expanded={open}
                  className="w-full text-left px-5 py-[18px] flex items-center justify-between gap-3.5 font-heading text-base uppercase text-cc-ink"
                >
                  <span>{item.question}</span>
                  <span
                    className="shrink-0 w-7 h-7 rounded-full border-2 border-cc-ink flex items-center justify-center text-base"
                    style={{ background: open ? '#CCFF00' : '#FBF7EE' }}
                  >
                    {open ? '–' : '+'}
                  </span>
                </button>
                {open && (
                  <p className="px-5 pb-5 text-[15px] font-semibold leading-relaxed text-[#5a4a6a]">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
