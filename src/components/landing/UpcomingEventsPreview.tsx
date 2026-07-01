import Link from 'next/link';
import { getUpcomingEvents } from '@/data/events';
import { EventCard } from '@/components/events/EventCard';

export function UpcomingEventsPreview() {
  const next = getUpcomingEvents().slice(0, 3);
  if (next.length === 0) return null;

  return (
    <section className="py-16 px-6">
      <div className="max-w-[1180px] mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-3 mb-9">
          <div>
            <span className="font-heading text-xs uppercase tracking-[0.05em] text-cc-lav-deep">
              Vendor Calendar
            </span>
            <h2 className="font-heading uppercase text-[clamp(34px,5vw,50px)] leading-[0.92] tracking-[-0.02em] mt-1.5">
              Upcoming Events
            </h2>
          </div>
          <Link
            href="/events"
            className="font-extrabold text-sm uppercase border-b-[3px] border-cc-lime pb-[3px] text-cc-ink"
          >
            View all events →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {next.map((e) => (
            <EventCard key={e.slug} event={e} />
          ))}
        </div>
      </div>
    </section>
  );
}
