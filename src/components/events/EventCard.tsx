'use client';

import type { VendorEvent } from '@/types';
import { formatJMD, whatsappLink } from '@/lib/utils';

const categoryLabel = (c: VendorEvent['category']) =>
  c
    .split('-')
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(' ');

export function EventCard({ event }: { event: VendorEvent }) {
  const start = new Date(event.startDate + 'T00:00:00');
  const end = event.endDate ? new Date(event.endDate + 'T00:00:00') : null;

  const dateLabel = end
    ? `${start.toLocaleDateString('en-JM', { day: 'numeric', month: 'short' })} – ${end.toLocaleDateString('en-JM', { day: 'numeric', month: 'short' })}`
    : start.toLocaleDateString('en-JM', { weekday: 'short', day: 'numeric', month: 'short' });

  const deadlinePassed = event.registrationDeadline
    ? new Date(event.registrationDeadline) < new Date()
    : false;

  const fee =
    event.vendorFee === null
      ? 'Fee TBC'
      : event.vendorFee === 0
      ? 'Free'
      : formatJMD(event.vendorFee);

  const waHref = whatsappLink(`I'm vending at ${event.name} — help me kit up`);

  return (
    <article className="flex flex-col gap-[11px] bg-cc-cream border-[3px] border-cc-ink rounded-[22px] p-6 shadow-[7px_7px_0_rgba(36,20,51,0.18)] transition hover:-translate-y-1 hover:shadow-[10px_10px_0_rgba(36,20,51,0.26)]">
      {/* Badges + date */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-heading text-[10px] uppercase bg-cc-lav border-2 border-cc-ink px-2.5 py-[3px] rounded-full">
          {categoryLabel(event.category)}
        </span>
        <span
          className="font-heading text-[10px] uppercase border-2 border-cc-ink px-2.5 py-[3px] rounded-full"
          style={{ background: event.confirmed ? '#8FE3C4' : '#FFD56A' }}
        >
          {event.confirmed ? 'Confirmed' : 'Tentative'}
        </span>
        <span className="ml-auto font-heading text-[13px] text-cc-plum">{dateLabel}</span>
      </div>

      {/* Title */}
      <h3 className="font-heading text-xl uppercase leading-tight text-cc-ink">{event.name}</h3>

      {/* Location */}
      <p className="text-[13px] font-bold text-cc-lav-deep leading-snug">
        📍 {event.venue} • {event.parish}
      </p>

      {/* Description */}
      <p className="text-[13.5px] font-semibold text-[#5a4a6a] leading-relaxed flex-1">
        {event.description}
      </p>

      {/* Divider + fee + actions */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-t-2 border-dashed border-cc-lav pt-3.5">
        <div className="flex items-center gap-2">
          <span className="font-heading text-[13px] text-cc-wa">{fee}</span>
          {event.registrationDeadline && (
            <span
              className={`font-heading text-[10px] uppercase ${deadlinePassed ? 'text-cc-pink' : 'text-cc-lav-deep'}`}
            >
              {deadlinePassed ? 'Deadline passed' : `Deadline ${formatShort(event.registrationDeadline)}`}
            </span>
          )}
        </div>
        <div className="flex gap-2">
          {event.sourceUrl && (
            <a
              href={event.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-heading text-[11px] uppercase px-3 py-2 rounded-full border-[3px] border-cc-ink bg-cc-cream shadow-[3px_3px_0_rgba(36,20,51,0.18)] transition hover:-translate-x-px hover:-translate-y-px"
            >
              Source
            </a>
          )}
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-heading text-[11px] uppercase px-3 py-2 rounded-full border-[3px] border-cc-ink bg-cc-lime shadow-[3px_3px_0_#1A1020] transition hover:-translate-x-px hover:-translate-y-px"
          >
            I&apos;m vending
          </a>
        </div>
      </div>
    </article>
  );
}

function formatShort(iso: string): string {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-JM', {
    day: 'numeric',
    month: 'short',
  });
}
