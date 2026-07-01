'use client';

import { useState, useMemo, useCallback, useEffect } from 'react';
import { checklistCategories } from '@/data/checklist';
import { whatsappLink } from '@/lib/utils';

const STORAGE_KEY = 'cc_checklist';

/* Per-section header colours, cycled across the categories (matches the
   lavender / lime / pink / mint rhythm of the finalized design). */
const SECTION_COLORS = ['#C9BCEF', '#CCFF00', '#FF5DA2', '#8FE3C4'];

function keyFor(catIdx: number, itemIdx: number) {
  return `${catIdx}-${itemIdx}`;
}

export function ChecklistContent() {
  const totalItems = useMemo(
    () => checklistCategories.reduce((sum, cat) => sum + cat.items.length, 0),
    []
  );

  const [checked, setChecked] = useState<Set<string>>(new Set());

  // Hydrate from localStorage on this device after mount (avoids SSR mismatch).
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      if (saved && typeof saved === 'object') {
        const restored = new Set<string>();
        for (const k of Object.keys(saved)) {
          if (saved[k]) restored.add(k);
        }
        setChecked(restored);
      }
    } catch {
      /* ignore malformed storage */
    }
  }, []);

  const persist = useCallback((next: Set<string>) => {
    try {
      const obj: Record<string, boolean> = {};
      next.forEach((k) => {
        obj[k] = true;
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
    } catch {
      /* storage may be unavailable — keep UI working regardless */
    }
  }, []);

  const toggleItem = useCallback(
    (key: string) => {
      setChecked((prev) => {
        const next = new Set(prev);
        if (next.has(key)) next.delete(key);
        else next.add(key);
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const resetAll = useCallback(() => {
    setChecked(new Set());
    try {
      localStorage.setItem(STORAGE_KEY, '{}');
    } catch {
      /* ignore */
    }
  }, []);

  const done = checked.size;
  const pct = totalItems > 0 ? Math.round((done / totalItems) * 100) : 0;

  return (
    <div className="bg-cc-cream text-cc-ink">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section
        className="border-b-[3px] border-cc-ink px-6 pt-[52px] pb-[46px] text-center"
        style={{
          background:
            'radial-gradient(120% 100% at 50% 0%, #E7DEFA 0%, #C9BCEF 60%, #B8A9E8 100%)',
        }}
      >
        <span className="cc-kick -rotate-2">✅ Free download</span>
        <h1 className="font-heading uppercase text-cc-plum text-[clamp(36px,6vw,68px)] leading-[.9] tracking-[-.03em] mt-[18px] mb-3">
          Pop-Up Vendor Checklist
        </h1>
        <p className="font-semibold text-[17px] text-cc-plum max-w-[560px] mx-auto">
          Everything you need to nail your next market — tick it off as you pack.
          Your progress saves automatically on this device.
        </p>
      </section>

      {/* ── Sticky progress row ──────────────────────────────── */}
      <section className="sticky top-0 z-[90] px-6 pt-[30px] pb-4 bg-[rgba(251,247,238,.95)] backdrop-blur-[6px] border-b-2 border-cc-lav">
        <div className="max-w-[840px] mx-auto flex items-center gap-[18px] flex-wrap">
          <div className="flex-1 min-w-[220px]">
            <div className="flex justify-between font-heading text-[13px] uppercase mb-2">
              <span>Your progress</span>
              <span>
                {done}/{totalItems} · {pct}%
              </span>
            </div>
            <div className="h-[18px] border-[3px] border-cc-ink rounded-full bg-cc-cream overflow-hidden">
              <div
                className="h-full bg-cc-lime border-r-[3px] border-cc-ink transition-[width] duration-300 motion-reduce:transition-none"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
          <button
            type="button"
            onClick={resetAll}
            className="font-heading text-[12px] uppercase px-[18px] py-[11px] rounded-full border-[3px] border-cc-ink cursor-pointer bg-cc-cream shadow-[3px_3px_0_rgba(36,20,51,0.18)] transition-transform duration-150 motion-reduce:transition-none hover:-translate-x-px hover:-translate-y-px"
          >
            Reset
          </button>
        </div>
      </section>

      {/* ── Section cards ────────────────────────────────────── */}
      <section className="px-6 pt-[30px] pb-[50px]">
        <div className="max-w-[840px] mx-auto flex flex-col gap-[22px]">
          {checklistCategories.map((cat, catIdx) => {
            const color = SECTION_COLORS[catIdx % SECTION_COLORS.length];

            return (
              <div
                key={cat.name}
                className="bg-cc-cream border-[3px] border-cc-ink rounded-[22px] shadow-[6px_6px_0_rgba(36,20,51,0.16)] overflow-hidden"
              >
                <div
                  className="flex items-center gap-3 px-[22px] py-[18px] border-b-[3px] border-cc-ink"
                  style={{ background: color }}
                >
                  <span className="text-[24px]" aria-hidden="true">
                    {cat.icon}
                  </span>
                  <h3 className="font-heading text-[18px] uppercase leading-none text-cc-ink">
                    {cat.name}
                  </h3>
                </div>

                <div className="px-[14px] py-[10px]">
                  {cat.items.map((item, itemIdx) => {
                    const key = keyFor(catIdx, itemIdx);
                    const isDone = checked.has(key);

                    return (
                      <button
                        type="button"
                        key={key}
                        onClick={() => toggleItem(key)}
                        aria-pressed={isDone}
                        className="w-full text-left bg-transparent border-none cursor-pointer flex items-center gap-[14px] px-2 py-3 border-b border-[#EDE7DA] last:border-b-0"
                      >
                        <span
                          className={`flex-none w-[26px] h-[26px] rounded-lg border-[3px] border-cc-ink flex items-center justify-center font-heading text-[15px] text-cc-ink ${
                            isDone ? 'bg-cc-lime' : 'bg-cc-cream'
                          }`}
                          aria-hidden="true"
                        >
                          {isDone ? '✓' : ''}
                        </span>
                        <span
                          className={`text-[15.5px] font-semibold flex-1 ${
                            isDone
                              ? 'line-through text-[#9a8faa]'
                              : 'text-cc-ink'
                          }`}
                        >
                          {item.label}
                        </span>
                        {item.essential && !isDone && (
                          <span className="flex-none text-[9px] font-heading uppercase tracking-wider text-cc-plum bg-cc-lav/60 border-2 border-cc-ink px-2 py-0.5 rounded-full">
                            Must-have
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Lime CTA band ────────────────────────────────────── */}
      <section className="bg-cc-lime border-t-[3px] border-b-[3px] border-cc-ink px-6 py-12 text-center">
        <h2 className="font-heading uppercase text-cc-ink text-[clamp(26px,3.6vw,40px)] leading-[.95] tracking-[-.02em]">
          Want this as a laminated booth card?
        </h2>
        <p className="font-bold text-[16px] text-cc-ink max-w-[520px] mx-auto mt-[14px] mb-[22px]">
          We print this checklist on a wipe-clean card you can chalk-tick at every
          market. Ask DeeDee to add one to your order.
        </p>
        <a
          href={whatsappLink('I want the printed vendor checklist card')}
          target="_blank"
          rel="noopener noreferrer"
          className="cc-btn cc-btn-wa"
        >
          💬 Get my booth card
        </a>
      </section>
    </div>
  );
}
