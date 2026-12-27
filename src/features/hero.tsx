import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { WhatsAppIcon } from '@/components/icons/whatsapp';
import { SPONSOR_URL, WHATSAPP_URL } from '@/data/community';
import type { Sponsor } from '@/data/sponsors';

function SponsorStrip({ sponsor }: { sponsor: Sponsor | null }) {
  return (
    <a
      href={sponsor ? sponsor.url : SPONSOR_URL}
      {...(sponsor && { target: '_blank', rel: 'noopener noreferrer sponsored' })}
      className="group flex items-center justify-between gap-6 border-t border-[color-mix(in_srgb,var(--primary)_25%,transparent)] bg-[color-mix(in_srgb,var(--bg)_80%,transparent)] px-4 py-5 transition-colors hover:bg-[var(--deep)] md:px-10"
    >
      <span className="flex flex-col gap-2 md:flex-row md:items-center md:gap-8">
        <span className="font-mono text-[12px] text-[var(--fg-muted)] group-hover:text-[var(--fg)]">
          {sponsor ? 'Presentado por' : 'Sponsor principal'}
        </span>
        {sponsor?.logo ? (
          <span className="relative block h-9 w-44">
            <Image src={sponsor.logo} alt={sponsor.name} fill sizes="176px" className="object-contain object-left" />
          </span>
        ) : (
          <span className="font-mono text-lg font-bold text-[var(--primary)] md:text-2xl">
            {sponsor ? sponsor.name : 'Tu marca puede estar acá'}
          </span>
        )}
        {sponsor?.tagline && <span className="text-[14px] text-[var(--fg)]">{sponsor.tagline}</span>}
      </span>
      <ArrowUpRight className="h-5 w-5 shrink-0 text-[var(--primary)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}

export default function Hero({ sponsor }: { sponsor: Sponsor | null }) {
  return (
    <section className="px-2 pt-[calc(var(--header-h)+8px)] md:px-4">
      <div className="relative flex flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] md:min-h-[calc(100svh-var(--header-h)-24px)]">
        <h1 className="relative z-10 px-4 pb-5 pt-6 text-[13.2vw] font-bold lg:-ml-[0.06em] lg:text-[13.8vw] leading-[0.9] tracking-[-0.06em] text-[var(--primary)] md:px-10 md:pt-10">
          Docta Valley
        </h1>

        <div className="relative aspect-[4/3] md:absolute md:inset-0 md:aspect-auto">
          <Image
            src="/events/evento-bandera-cordoba.jpeg"
            alt="Miembros de Docta Valley en un evento, con la bandera de Córdoba"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_35%]"
          />
          <div className="absolute inset-0 bg-[var(--deep)] opacity-60 mix-blend-color" />
          <div className="absolute inset-0 hidden bg-[linear-gradient(to_bottom,rgba(8,10,7,0.88)_0%,rgba(8,10,7,0.15)_38%,rgba(8,10,7,0.15)_50%,rgba(8,10,7,0.95)_88%)] md:block" />
        </div>

        <div className="relative z-10 mt-auto flex flex-col gap-6 px-4 py-6 md:px-10 md:pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-[var(--fg)] md:text-5xl">
              Córdoba no espera. <span className="inline-block">Construye.</span>
            </p>
            <p className="mt-3 text-base text-[var(--fg)] md:text-lg">
              Somos la comunidad de founders y builders tech de Córdoba, Argentina.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button size="lg" className="h-12" asChild>
              <Link href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="mr-2 h-4 w-4" />
                Unirme a la comunidad
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 border-primary-muted bg-[color-mix(in_srgb,var(--bg)_60%,transparent)] text-[var(--primary)] hover:text-[var(--primary)]"
              asChild
            >
              <a href="#sponsors">Ser sponsor</a>
            </Button>
          </div>
        </div>

        <div className="relative z-10">
          <SponsorStrip sponsor={sponsor} />
        </div>
      </div>
    </section>
  );
}
