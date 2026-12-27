import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import PageIntro from '@/features/page-intro';
import { Button } from '@/components/ui/button';
import { WhatsAppIcon } from '@/components/icons/whatsapp';
import { members } from '@/data/members';
import { WHATSAPP_URL } from '@/data/community';
import { JsonLd } from '@/components/json-ld';
import { breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  alternates: { canonical: '/members' },
  title: 'Founders y builders de Córdoba',
  description: 'Quiénes son los founders, builders e inversores de Docta Valley, la comunidad tech de Córdoba, Argentina, y qué está construyendo cada uno.',
};

const linkLabels = { linkedin: 'LinkedIn', twitter: 'X', github: 'GitHub', website: 'Web' } as const;

export default function MembersPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema('Miembros', '/members')} />
      <PageIntro
        title="Miembros"
        text="Founders, builders e inversores que hacen la escena."
        action={
          <Button size="lg" className="h-12" asChild>
            <Link href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="mr-2 h-4 w-4" />
              Unirme a la comunidad
            </Link>
          </Button>
        }
      />
      <ul className="container grid grid-cols-2 gap-x-4 gap-y-12 px-4 pb-24 md:grid-cols-3 md:gap-x-6 md:gap-y-16 md:pb-32 lg:grid-cols-4">
        {members.map((member) => (
          <li key={member.id}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-md)] bg-[var(--surface)]">
              <Image
                src={member.image_url}
                alt=""
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 340px"
                className="object-cover grayscale transition duration-300 hover:grayscale-0"
              />
            </div>
            <h2 className="mt-4 font-sans text-lg font-semibold normal-case leading-tight tracking-[-0.01em] text-[var(--fg)] md:text-xl">
              {member.name}
            </h2>
            <p className="mt-1 text-[14px] leading-snug text-[var(--fg-muted)]">{member.bio}</p>
            {member.role === 'founder' && (
              <p className="mt-1 text-[14px] leading-snug text-[var(--accent-text)]">Cofounder de Docta Valley</p>
            )}
            <ul className="mt-2 flex flex-wrap gap-x-4">
              {(Object.keys(linkLabels) as (keyof typeof linkLabels)[]).map((key) => {
                const href = member.links[key];
                return (
                  href && (
                    <li key={key}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${linkLabels[key]} de ${member.name}`}
                        className="inline-block py-2 text-[14px] text-[var(--primary)] underline-offset-4 hover:underline"
                      >
                        {linkLabels[key]}
                      </a>
                    </li>
                  )
                );
              })}
            </ul>
          </li>
        ))}
      </ul>
    </>
  );
}
