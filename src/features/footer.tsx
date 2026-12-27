import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { navItems, socialItems } from '@/data/layout';
import { SPONSOR_URL, WHATSAPP_URL } from '@/data/community';

const linkClass = 'py-1 text-[15px] text-[var(--fg-muted)] transition-colors hover:text-[var(--primary)]';
const external = { target: '_blank', rel: 'noopener noreferrer' };

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-[var(--bg)]">
      <div className="container px-4 pt-16 md:pt-24">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-[1fr_1fr_2fr]">
          <nav aria-label="Secciones" className="flex flex-col items-start">
            {navItems
              .filter((item) => item.showOnFooter)
              .map((item) => (
                <Link key={item.href} href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              ))}
          </nav>
          <nav aria-label="Redes" className="flex flex-col items-start">
            {socialItems.map((item) => (
              <Link key={item.href} href={item.href} {...external} className={linkClass}>
                {item.label}
              </Link>
            ))}
            <a href="mailto:doctavalley@gmail.com" className={linkClass}>
              Email
            </a>
          </nav>
          <div className="col-span-2 flex flex-col gap-3 sm:flex-row md:col-span-1 md:justify-end">
            <Button size="lg" className="h-12" asChild>
              <Link href={WHATSAPP_URL} {...external}>
                Unirme a la comunidad
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="h-12 text-[var(--primary)]" asChild>
              <a href={SPONSOR_URL}>Ser sponsor</a>
            </Button>
          </div>
        </div>
        <p
          aria-hidden="true"
          className="mt-16 whitespace-nowrap font-mono text-[13.2vw] md:-ml-[0.06em] md:text-[min(14.2vw,204px)] font-bold uppercase leading-[0.9] tracking-[-0.06em] text-[var(--primary)]"
        >
          Docta Valley
        </p>
        <div className="mt-6 flex flex-col gap-2 border-t border-[var(--border)] py-6 text-[13px] text-[var(--fg-muted)] md:flex-row md:justify-between">
          <p>&copy; {new Date().getFullYear()} Docta Valley</p>
          <p>
            Dudas o sugerencias:{' '}
            <Link href="https://x.com/mativallej_" {...external} className="text-[var(--primary)] hover:underline">
              @mativallej_
            </Link>{' '}
            <Link href="https://x.com/lucasnasich" {...external} className="text-[var(--primary)] hover:underline">
              @lucasnasich
            </Link>
          </p>
          <p className="font-mono">Córdoba, Argentina 31.42° S, 64.18° O</p>
        </div>
      </div>
    </footer>
  );
}
