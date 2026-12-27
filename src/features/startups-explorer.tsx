'use client';
import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { CommunityStartup } from '@/types/startup';

const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

const matches = (startup: CommunityStartup, query: string) =>
  normalize(
    [startup.name, startup.description, startup.category?.label, ...startup.founders.map((f) => f.name), ...(startup.tags ?? [])].join(' '),
  ).includes(normalize(query.trim()));

function StartupRow({ startup }: { startup: CommunityStartup }) {
  const href = startup.links.website || startup.links.linkedin;
  const Row = href ? 'a' : 'div';

  return (
    <Row
      {...(href && { href, target: '_blank', rel: 'noopener noreferrer' })}
      className="group grid grid-cols-[56px_1fr_20px] items-start gap-x-4 gap-y-3 border-t border-[var(--border)] py-7 transition-colors hover:bg-[var(--surface)] md:grid-cols-[72px_4fr_5fr_3fr_24px] md:gap-x-8 md:px-4"
    >
      <Image
        src={startup.image_url}
        alt=""
        width={72}
        height={72}
        unoptimized={startup.image_url.startsWith('http')}
        className="h-14 w-14 rounded-[var(--radius)] object-cover md:h-[72px] md:w-[72px]"
      />
      <div>
        <h2 className="font-sans text-2xl font-semibold normal-case tracking-[-0.02em] text-[var(--fg)] group-hover:text-[var(--primary)] md:text-3xl">
          {startup.name}
        </h2>
        <p className="mt-1 text-[14px] text-[var(--accent-text)]">
          {startup.category?.label}
          {startup.status === 'development' && ', en desarrollo'}
        </p>
      </div>
      <p className="col-span-3 max-w-[52ch] text-[15px] leading-relaxed text-[var(--fg)] md:col-span-1 md:col-start-3">
        {startup.description}
      </p>
      <div className="col-span-3 text-[14px] leading-relaxed text-[var(--fg-muted)] md:col-span-1 md:col-start-4">
        {startup.founders.length > 0 && <p>{startup.founders.map((founder) => founder.name).join(', ')}</p>}
        <p>{startup.location}</p>
      </div>
      {href && (
        <ArrowUpRight className="col-start-3 row-start-1 h-5 w-5 text-[var(--fg-muted)] group-hover:text-[var(--primary)] md:col-start-5" />
      )}
    </Row>
  );
}

export default function StartupsExplorer({ startups }: { startups: CommunityStartup[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string | null>(null);

  const categories = Array.from(new Set(startups.flatMap((startup) => startup.category?.label ?? [])));
  const visible = startups.filter(
    (startup) => (!category || startup.category?.label === category) && matches(startup, query),
  );
  const reset = () => {
    setQuery('');
    setCategory(null);
  };

  return (
    <div className="container px-4 pb-24 md:pb-32">
      <label htmlFor="buscar-startup" className="mb-2 block text-[14px] text-[var(--fg-muted)]">
        Buscar por nombre, rubro o founder
      </label>
      <input
        id="buscar-startup"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="h-14 w-full rounded-[var(--radius-md)] border border-[var(--muted-fg)] bg-[var(--surface)] px-4 text-lg text-[var(--fg)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--primary)]"
      />
      <div role="group" aria-label="Filtrar por rubro" className="mt-4 flex flex-wrap gap-2">
        {[null, ...categories].map((label) => (
          <button
            key={label ?? 'todas'}
            type="button"
            aria-pressed={category === label}
            onClick={() => setCategory(label)}
            className="h-11 rounded-[var(--radius)] border border-[var(--border)] px-4 text-[14px] text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)] aria-pressed:border-[var(--primary)] aria-pressed:bg-[var(--primary)] aria-pressed:font-medium aria-pressed:text-[var(--bg)]"
          >
            {label ?? 'Todas'}
          </button>
        ))}
      </div>
      <p role="status" className="mb-4 mt-10 text-[14px] text-[var(--fg-muted)]">
        {visible.length === 1 ? '1 startup' : `${visible.length} startups`}
      </p>
      {visible.length > 0 ? (
        <ul className="border-b border-[var(--border)]">
          {visible.map((startup) => (
            <li key={startup.id}>
              <StartupRow startup={startup} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="border-y border-[var(--border)] py-16">
          <p className="text-xl font-medium text-[var(--fg)]">Ninguna startup coincide con tu búsqueda.</p>
          <Button variant="outline" size="lg" className="mt-6" onClick={reset}>
            Ver todas
          </Button>
        </div>
      )}
    </div>
  );
}
