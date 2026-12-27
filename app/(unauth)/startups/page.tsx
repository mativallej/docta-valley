import type { Metadata } from 'next';
import PageIntro from '@/features/page-intro';
import StartupsExplorer from '@/features/startups-explorer';
import { Button } from '@/components/ui/button';
import { communityStartups } from '@/data/startups';
import { ADD_STARTUP_URL } from '@/data/community';

export const metadata: Metadata = {
  alternates: { canonical: '/startups' },
  title: 'Startups',
  description: 'Las startups que se construyen en la comunidad Docta Valley, en Córdoba, Argentina.',
};

export default function StartupsPage() {
  return (
    <>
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
