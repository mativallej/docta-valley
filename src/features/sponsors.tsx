import Image from 'next/image';
import { SPONSOR_URL } from '@/data/community';
import type { Sponsor } from '@/data/sponsors';

const benefits = [
  { name: 'Tu marca en el hero', text: 'El sponsor principal es lo primero que se ve al entrar al sitio.' },
  { name: 'Presencia en eventos', text: 'Acompañás los encuentros donde se junta la comunidad en Córdoba.' },
  { name: 'Cerca de los builders', text: 'Conocés de primera mano a quienes están creando startups acá.' },
];

const MIN_SLOTS = 4;

export default function Sponsors({ sponsors }: { sponsors: Sponsor[] }) {
  const emptySlots = Math.max(MIN_SLOTS - sponsors.length, 0);
  const slotClass = 'flex h-28 items-center justify-center border-b border-r border-[color-mix(in_srgb,var(--deep)_30%,transparent)] p-6 text-center';

  return (
    <section id="sponsors" className="scroll-mt-14 bg-[var(--primary)] text-[var(--deep)]">
      <div className="container px-4 py-20 md:py-28">
        <div className="grid gap-8 md:grid-cols-[7fr_5fr] md:items-end md:gap-16">
          <h2 className="text-balance text-[clamp(2.25rem,6vw,5.25rem)] font-bold leading-[0.98] tracking-[-0.05em]">
            Hacé posible la escena
          </h2>
          <div>
            <p className="max-w-[44ch] text-lg leading-snug">
              Docta Valley crece con empresas que apuestan por el talento de Córdoba. Sumate como sponsor y ayudanos a
              hacer más encuentros.
            </p>
            <a
              href={SPONSOR_URL}
              className="mt-6 inline-flex h-12 items-center rounded-[var(--radius-md)] bg-[var(--deep)] px-6 font-mono text-[13px] font-semibold uppercase tracking-[0.1em] text-[var(--primary)] transition-colors hover:bg-[var(--bg)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--deep)]"
            >
              Quiero ser sponsor
            </a>
          </div>
        </div>

        <ul className="mt-16 grid grid-cols-2 border-l border-t border-[color-mix(in_srgb,var(--deep)_30%,transparent)] md:grid-cols-4">
          {sponsors.map((sponsor) => (
            <li key={sponsor.name}>
              <a
                href={sponsor.url}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className={`${slotClass} transition-colors hover:bg-[color-mix(in_srgb,var(--deep)_10%,transparent)]`}
              >
                {sponsor.logo ? (
                  <span className="relative block h-full w-full">
                    <Image src={sponsor.logo} alt={sponsor.name} fill sizes="240px" className="object-contain" />
                  </span>
                ) : (
                  <span className="flex items-center gap-3 text-2xl font-bold tracking-[-0.02em]">
                    {sponsor.icon && (
                      <Image src={sponsor.icon} alt="" width={48} height={48} className="h-12 w-12 object-contain" />
                    )}
                    {sponsor.name}
                  </span>
                )}
              </a>
            </li>
          ))}
          {Array.from({ length: emptySlots }, (_, i) => (
            <li key={i} className={`${slotClass} font-mono text-[14px]`}>
              Tu logo acá
            </li>
          ))}
        </ul>

        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {benefits.map((benefit) => (
            <li key={benefit.name}>
              <h3 className="text-base font-bold normal-case">{benefit.name}</h3>
              <p className="mt-2 max-w-[36ch] text-[15px] leading-snug">{benefit.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
