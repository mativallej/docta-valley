import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { communityStats, WHATSAPP_URL } from '@/data/community';

const steps = [
  { name: '/sumate', text: 'Entrás al grupo de WhatsApp y te presentás: quién sos y qué estás construyendo.' },
  { name: '/vení', text: 'Nos juntamos en persona en Córdoba. Meetups, asados y charlas entre founders.' },
  { name: '/construí', text: 'Compartís ideas, encontrás con quién armar equipo y lanzás desde acá.' },
];

export default function Mission() {
  return (
    <>
      <section className="container px-4 py-20 md:py-32">
        <p className="max-w-[24ch] text-[clamp(1.9rem,5vw,4.25rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[var(--fg)]">
          <span className="text-[var(--accent-text)]">Las grandes startups no nacen de un genio solo.</span> Nacen de una
          escena: gente que comparte lo que construye, se ayuda y sube la vara.
        </p>
        <dl className="mt-16 grid grid-cols-3 gap-4 border-t border-[var(--border)] pt-8 md:mt-24">
          {communityStats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="mt-2 text-[14px] text-[var(--fg-muted)] md:text-base">{stat.label}</dt>
              <dd className="font-mono text-[clamp(2rem,8vw,6.5rem)] font-bold leading-none tracking-[-0.06em] text-[var(--primary)]">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="comunidad" className="scroll-mt-14 border-y border-[var(--border)] bg-[var(--surface)]">
        <div className="container grid gap-10 px-4 py-16 md:grid-cols-[5fr_7fr] md:gap-16 md:py-24">
          <div className="flex flex-col items-start gap-8">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-[var(--fg)] md:text-5xl">
              Un espacio para founders y builders
            </h2>
            <Button size="lg" asChild>
              <Link href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                Unirme a la comunidad
              </Link>
            </Button>
          </div>
          <div>
            <div className="relative aspect-[3/2] overflow-hidden rounded-[var(--radius-lg)]">
              <Image
                src="/events/evento-comunidad.jpeg"
                alt="Encuentro de la comunidad Docta Valley en Córdoba"
                fill
                sizes="(max-width: 768px) 100vw, 780px"
                className="object-cover object-[50%_70%]"
              />
            </div>
            <p className="mt-5 max-w-[46ch] text-lg font-medium leading-snug text-[var(--fg)] md:text-xl">
              Tengas una startup andando, una idea o ganas de construir, este es tu lugar.
            </p>
          </div>
        </div>
        <ol className="container grid px-4 pb-16 md:grid-cols-3 md:pb-24">
          {steps.map((step) => (
            <li
              key={step.name}
              className="border-t border-[var(--border)] py-6 md:border-l md:border-t-0 md:px-6 md:py-2 md:first:border-l-0 md:first:pl-0"
            >
              <h3 className="font-mono text-base font-semibold normal-case text-[var(--accent-text)]">{step.name}</h3>
              <p className="mt-3 max-w-[38ch] text-[15px] text-[var(--fg-muted)]">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
