import type { Metadata } from 'next';
import Hero from '@/features/hero';
import Mission from '@/features/mission';
import EventsList from '@/features/events-list';
import { MembersWall, StartupsDirectory } from '@/features/directory';
import Sierras from '@/features/sierras';
import Sponsors from '@/features/sponsors';
import { communityEvents } from '@/data/events';
import { members } from '@/data/members';
import { communityStartups } from '@/data/startups';
import { heroSponsor, sponsors } from '@/data/sponsors';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <>
      <Hero sponsor={heroSponsor} />
      <Mission />
      <EventsList events={communityEvents} />
      <Sierras />
      <StartupsDirectory startups={communityStartups} />
      <MembersWall members={members} />
      <Sponsors sponsors={sponsors} />
    </>
  );
}
