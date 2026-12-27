import Header from '@/features/header';
import Hero from '@/features/hero';
import Mission from '@/features/mission';
import EventsList from '@/features/events-list';
import { MembersWall, StartupsDirectory } from '@/features/directory';
import Sponsors from '@/features/sponsors';
import Footer from '@/features/footer';
import { communityEvents } from '@/data/events';
import { members } from '@/data/members';
import { communityStartups } from '@/data/startups';
import { heroSponsor, sponsors } from '@/data/sponsors';

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero sponsor={heroSponsor} />
        <Mission />
        <EventsList events={communityEvents} />
        <StartupsDirectory startups={communityStartups} />
        <MembersWall members={members} />
        <Sponsors sponsors={sponsors} />
      </main>
      <Footer />
    </>
  );
}
