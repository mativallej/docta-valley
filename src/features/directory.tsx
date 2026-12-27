import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import type { CommunityStartup } from '@/types/startup';
import type { Member } from '@/types/member';

const external = { target: '_blank', rel: 'noopener noreferrer' };

export function StartupsDirectory({ startups }: { startups: CommunityStartup[] }) {
  return (
    <section id="startups" className="scroll-mt-14 border-t border-[var(--border)]">
      <div className="container px-4 py-20 md:py-28">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-[var(--fg)] md:text-5xl">Startups de Docta</h2>
          <Button variant="outline" size="lg" className="self-start" asChild>
            <Link href="/startups">Buscar y filtrar</Link>
          </Button>
        </div>
        <ul className="grid border-b border-[var(--border)] md:grid-cols-2 md:gap-x-12">
          {startups.map((startup) => {
            const href = startup.links.website || startup.links.linkedin;
            const row = (
              <>
                <Image
                  src={startup.image_url || '/placeholder.svg'}
                  alt=""
                  width={48}
                  height={48}
                  unoptimized={startup.image_url.startsWith('http')}
                  className="h-12 w-12 shrink-0 rounded-[var(--radius)] object-cover"
                />
                <span className="min-w-0">
                  <span className="block text-lg font-semibold text-[var(--fg)] group-hover:text-[var(--primary)]">
                    {startup.name}
                  </span>
                  <span className="line-clamp-2 text-[14px] leading-snug text-[var(--fg-muted)]">
                    {startup.description}
                  </span>
                </span>
              </>
            );
            const className = 'group flex h-full items-center gap-4 py-5';
            return (
              <li key={startup.id} className="border-t border-[var(--border)]">
                {href ? (
                  <Link href={href} {...external} className={className}>
                    {row}
                  </Link>
                ) : (
                  <div className={className}>{row}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function MembersWall({ members }: { members: Member[] }) {
  return (
    <section id="members" className="container scroll-mt-14 px-4 pb-20 md:pb-28">
      <h2 className="mb-10 text-3xl font-bold tracking-[-0.03em] text-[var(--fg)] md:text-5xl">Quiénes somos</h2>
      <ul className="grid grid-cols-3 gap-x-3 gap-y-6 md:grid-cols-6 md:gap-x-4 md:gap-y-8">
        {members.map((member) => {
          const href = member.links.linkedin || member.links.twitter || member.links.website || '/members';
          return (
            <li key={member.id}>
              <Link href={href} {...external} className="group block">
                <span className="relative block aspect-square overflow-hidden rounded-[var(--radius)] bg-[var(--surface)]">
                  <Image
                    src={member.image_url}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 33vw, 220px"
                    className="object-cover grayscale transition duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0"
                  />
                </span>
                <span className="mt-2 block text-[13px] font-medium leading-tight text-[var(--fg)] group-hover:text-[var(--primary)] md:text-[15px]">
                  {member.name}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <Button variant="outline" size="lg" className="mt-10" asChild>
        <Link href="/members">Ver perfiles</Link>
      </Button>
    </section>
  );
}
