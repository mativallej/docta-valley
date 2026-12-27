import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { WHATSAPP_URL } from '@/data/community';
import type { Event } from '@/types/events';
import { formatEventDate } from '@/utils/format-event-date';

const rowClass =
  'group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 border-t border-[var(--border)] py-6 transition-colors hover:bg-[var(--surface)] md:grid-cols-[170px_1fr_200px_24px] lg:grid-cols-[220px_1fr_280px_24px] md:px-4';

export default function EventsList({ events }: { events: Event[] }) {
  const sorted = [...events].sort((a, b) => b.date.localeCompare(a.date));
  const hasUpcoming = sorted.some((event) => !event.completed);

  return (
    <section id="events" className="container scroll-mt-14 px-4 py-20 md:py-28">
      <h2 className="mb-10 text-3xl font-bold tracking-[-0.03em] text-[var(--fg)] md:text-5xl">Eventos</h2>
      <ul className="border-b border-[var(--border)]">
        {!hasUpcoming && (
          <li>
            <Link href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={rowClass}>
              <span className="col-start-1 font-mono text-[14px] text-[var(--accent-text)]">Próximo evento</span>
              <span className="col-start-1 text-xl font-semibold text-[var(--primary)] md:col-start-2">
                Se anuncia primero en WhatsApp
              </span>
              <ArrowUpRight className="col-start-2 row-span-2 row-start-1 h-5 w-5 text-[var(--primary)] md:col-start-4 md:row-span-1" />
            </Link>
          </li>
        )}
        {sorted.map((event) => (
          <li key={event.id}>
            <Link href={event.lumaLink} target="_blank" rel="noopener noreferrer" className={rowClass}>
              <time dateTime={event.date} className="col-start-1 font-mono text-[14px] text-[var(--fg-muted)]">
                {formatEventDate(event.date)}
              </time>
              <span className="col-start-1 text-xl font-semibold text-[var(--fg)] md:col-start-2">{event.title}</span>
              <span className="col-start-1 text-[14px] text-[var(--fg-muted)] md:col-start-3">{event.location}</span>
              <ArrowUpRight className="col-start-2 row-span-3 row-start-1 h-5 w-5 text-[var(--fg-muted)] group-hover:text-[var(--primary)] md:col-start-4 md:row-span-1" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
