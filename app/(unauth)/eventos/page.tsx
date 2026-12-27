import type { Metadata } from 'next';
import Link from 'next/link';
import PageIntro from '@/features/page-intro';
import { EventRows } from '@/features/events-list';
import { Button } from '@/components/ui/button';
import { WhatsAppIcon } from '@/components/icons/whatsapp';
import { JsonLd } from '@/components/json-ld';
import { communityEvents } from '@/data/events';
import { WHATSAPP_URL } from '@/data/community';
import { breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  alternates: { canonical: '/eventos' },
  title: 'Eventos de startups en Córdoba',
  description:
    'Meetups, asados y after offices para founders y builders en Córdoba, Argentina. Los encuentros que organizó Docta Valley y cómo enterarte del próximo.',
};

// Sin JSON-LD de Event a propósito: Google pide una página por evento y desaconseja marcar un listado.
// Ver docs/seo/ANTIPATRONES.md A3.
export default function EventsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema('Eventos', '/eventos')} />
      <PageIntro
        title="Eventos"
        text="Meetups, asados y after offices para founders y builders en Córdoba."
        action={
          <Button size="lg" className="h-12" asChild>
            <Link href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="mr-2 h-4 w-4" />
              Enterarme del próximo
            </Link>
          </Button>
        }
      />
      <div className="container px-4 pb-24 md:pb-32">
        <EventRows events={communityEvents} showDescription />
      </div>
    </>
  );
}
