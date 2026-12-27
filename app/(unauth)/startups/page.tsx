import type { Metadata } from 'next';
import PageIntro from '@/features/page-intro';
import StartupsExplorer from '@/features/startups-explorer';
import { Button } from '@/components/ui/button';
import { communityStartups } from '@/data/startups';
import { ADD_STARTUP_URL } from '@/data/community';
import { JsonLd } from '@/components/json-ld';
import { breadcrumbSchema, startupsSchema } from '@/lib/schema';

export const metadata: Metadata = {
  alternates: { canonical: '/startups' },
  title: 'Startups de Córdoba, Argentina',
  description: 'Directorio de las startups de la comunidad Docta Valley, en Córdoba, Argentina: qué hacen, quién las fundó y en qué rubro están.',
};

export default function StartupsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema('Startups', '/startups')} />
      <JsonLd data={startupsSchema()} />
      <PageIntro
        title="Startups"
        text="Lo que está construyendo la comunidad, desde Córdoba."
        action={
          <Button size="lg" className="h-12" asChild>
            <a href={ADD_STARTUP_URL}>Sumar mi startup</a>
          </Button>
        }
      />
      <StartupsExplorer startups={communityStartups} />
    </>
  );
}
