'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { navItems } from '@/data/layout';
import { WHATSAPP_URL } from '@/data/community';

export default function Header() {
  const [open, setOpen] = useState(false);
  const items = navItems.filter((item) => item.showOnHeader);

  return (
    <header
      className="fixed top-0 z-50 w-full bg-[color-mix(in_srgb,var(--bg)_95%,transparent)] backdrop-blur"
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <div className="container flex h-[var(--header-h)] items-center justify-between px-4">
        <Link href="/" className="font-mono text-[15px] font-bold uppercase text-[var(--primary)]">
          Docta Valley
        </Link>
        <nav aria-label="Principal" className="hidden gap-7 md:flex">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="py-2 text-[14px] text-[var(--fg-muted)] transition-colors hover:text-[var(--primary)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <Button size="sm" asChild>
            <Link href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              Unirme
            </Link>
          </Button>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center text-[var(--primary)] md:hidden"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="menu-mobile" aria-label="Principal" className="border-y border-[var(--border)] px-4 py-2 md:hidden">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-xl font-medium text-[var(--fg)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
