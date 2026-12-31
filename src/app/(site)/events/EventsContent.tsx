'use client';

import { useMemo, useState } from 'react';
import { MapPin, List, LayoutGrid } from 'lucide-react';
import { events, getUpcomingEvents, groupEventsByMonth } from '@/data/events';
import type { EventCategory, Parish, VendorEvent } from '@/types';
import { AddEventForm } from '@/components/events/AddEventForm';
import { EventCard } from '@/components/events/EventCard';
import { EventCalendar } from '@/components/events/EventCalendar';

const PARISH_OPTIONS: (Parish | 'all')[] = [
  'all',
  'Kingston',
  'St. Andrew',
  'St. Catherine',
  'Clarendon',
  'Manchester',
  'St. Elizabeth',
  'St. James',
  'Westmoreland',
  'Hanover',
  'Trelawny',
  'St. Ann',
  'St. Mary',
  'Portland',
  'St. Thomas',
];

const CATEGORY_OPTIONS: (EventCategory | 'all')[] = [
  'all',
  'craft-fair',
  'food-expo',
  'cultural-festival',
  'church-bazaar',
  'school-fair',
  'farmers-market',
  'pop-up-market',
  'holiday-market',
  'music-festival',
  'expo-trade',
];

const categoryLabel = (c: EventCategory | 'all') =>
  c === 'all' ? 'All events' : c.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');

const CHIP_BASE =
  'font-heading text-xs uppercase px-4 py-2.5 rounded-full border-[3px] border-cc-ink cursor-pointer transition hover:-translate-x-px hover:-translate-y-px';
const CHIP_ON = 'bg-cc-ink text-cc-lime shadow-[4px_4px_0_#CCFF00]';
const CHIP_OFF = 'bg-cc-cream text-cc-ink shadow-[3px_3px_0_rgba(36,20,51,0.18)]';

export function EventsContent() {
  const [view, setView] = useState<'list' | 'calendar'>('calendar');
  const [parishFilter, setParishFilter] = useState<Parish | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<EventCategory | 'all'>('all');
  const [showAddForm, setShowAddForm] = useState(false);

  const upcoming = useMemo(() => getUpcomingEvents(), []);

  const filtered: VendorEvent[] = useMemo(() => {
    return upcoming.filter((e) => {
      if (parishFilter !== 'all' && e.parish !== parishFilter) return false;
      if (categoryFilter !== 'all' && e.category !== categoryFilter) return false;
      return true;
    });
  }, [upcoming, parishFilter, categoryFilter]);

  const byMonth = useMemo(() => groupEventsByMonth(filtered), [filtered]);

  return (
    <div className="min-h-screen bg-cc-cream text-cc-ink">
      {/* Hero */}
      <section
        className="border-b-[3px] border-cc-ink px-6 pt-13 pb-12 text-center"
        style={{
          background:
            'radial-gradient(120% 100% at 50% 0%, #E7DEFA 0%, #C9BCEF 60%, #B8A9E8 100%)',
        }}
      >
        <span className="cc-kick -rotate-2">📅 Vendor calendar</span>
        <h1 className="font-heading uppercase text-[clamp(38px,6.4vw,72px)] leading-[0.9] tracking-tight mt-[18px] mb-3 text-cc-plum">
          Upcoming Events
        </h1>
        <p className="font-semibold text-[17px] text-cc-plum max-w-[600px] mx-auto">
          Craft fairs, food expos, and cultural festivals across Jamaica where pop-up vendors can
          register. Hand-curated from JTB, JCDC, parish councils, and community IG.
        </p>
      </section>

      {/* Sticky filter bar */}
      <section className="sticky top-16 sm:top-20 z-40 px-4 sm:px-6 pt-6 pb-3 bg-cc-cream/95 backdrop-blur-md border-b-[3px] border-cc-ink">
        <div className="max-w-[1100px] mx-auto flex flex-col gap-3 items-center">
          {/* View toggle */}
          <div className="flex gap-2.5 flex-wrap justify-center">
            <button
              onClick={() => setView('calendar')}
              className={`${CHIP_BASE} inline-flex items-center gap-2 ${view === 'calendar' ? CHIP_ON : CHIP_OFF}`}
            >
              <LayoutGrid size={13} />
              Calendar
            </button>
            <button
              onClick={() => setView('list')}
              className={`${CHIP_BASE} inline-flex items-center gap-2 ${view === 'list' ? CHIP_ON : CHIP_OFF}`}
            >
              <List size={13} />
              List
            </button>
          </div>

          {/* Category chips */}
          <div className="flex gap-2.5 flex-wrap justify-center">
            {CATEGORY_OPTIONS.map((c) => (
              <button
                key={c}
                onClick={() => setCategoryFilter(c)}
                className={`${CHIP_BASE} ${categoryFilter === c ? CHIP_ON : CHIP_OFF}`}
              >
                {categoryLabel(c)}
              </button>
            ))}
          </div>

          {/* Parish filter */}
          <label className="inline-flex items-center gap-2">
            <MapPin size={16} className="text-cc-plum" />
            <select
              value={parishFilter}
              onChange={(e) => setParishFilter(e.target.value as Parish | 'all')}
              className="font-heading text-xs uppercase px-4 py-2 rounded-full border-[3px] border-cc-ink bg-cc-cream text-cc-ink shadow-[3px_3px_0_rgba(36,20,51,0.18)] cursor-pointer focus:outline-none"
            >
              {PARISH_OPTIONS.map((p) => (
                <option key={p} value={p}>
                  {p === 'all' ? 'All parishes' : p}
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

      {/* Body */}
      <section className="max-w-[1100px] mx-auto px-6 py-8">
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-cc-plum font-semibold">
              No events match those filters yet. Know of one?{' '}
              <button
                onClick={() => setShowAddForm(true)}
                className="text-cc-lav-deep font-bold underline hover:no-underline"
              >
                Add it to the calendar
              </button>
              .
            </p>
          </div>
        )}

        {view === 'calendar' && filtered.length > 0 && <EventCalendar events={filtered} />}

        {view === 'list' && filtered.length > 0 && (
          <div className="space-y-10">
            {Array.from(byMonth.entries()).map(([month, list]) => (
              <div key={month}>
                <h2 className="font-heading text-2xl uppercase text-cc-plum mb-4">
                  {formatMonth(month)}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-[22px]">
                  {list.map((e) => (
                    <EventCard key={e.slug} event={e} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-12 pt-8 border-t-2 border-dashed border-cc-lav text-sm text-cc-plum/80">
          <p className="mb-2">
            <strong className="text-cc-ink">Dates &amp; booth fees change.</strong> Always click the
            source link on an event card to verify the latest info with the host before paying
            registration.
          </p>
          <p>
            Showing {filtered.length} of {events.length} tracked events. New to the calendar? Submit
            one via{' '}
            <button
              onClick={() => setShowAddForm(true)}
              className="text-cc-lav-deep font-bold underline hover:no-underline"
            >
              Add an Event
            </button>{' '}
            — Danielle reviews every submission before it goes live.
          </p>
        </div>
      </section>

      {/* Bottom CTA band */}
      <section className="bg-cc-plum border-t-[3px] border-cc-ink px-6 py-12 text-center text-cc-cream">
        <h2 className="font-heading uppercase text-[clamp(26px,3.6vw,40px)] leading-[0.95] tracking-tight text-cc-lime">
          Hosting a market or know of one?
        </h2>
        <p className="font-bold text-base text-cc-lav max-w-[520px] mx-auto mt-3.5 mb-5">
          Tell us and we&apos;ll add it to the calendar — and help your vendors show up looking sharp.
        </p>
        <button
          onClick={() => setShowAddForm(true)}
          className="cc-btn"
          style={{ background: '#FF5DA2', color: '#fff', boxShadow: '4px 4px 0 #CCFF00' }}
        >
          Submit an event →
        </button>
      </section>

      {showAddForm && <AddEventForm onClose={() => setShowAddForm(false)} />}
    </div>
  );
}

function formatMonth(yyyymm: string): string {
  const [y, m] = yyyymm.split('-').map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString('en-JM', {
    month: 'long',
    year: 'numeric',
  });
}
