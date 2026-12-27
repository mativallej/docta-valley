import Link from 'next/link';
import { faqItems } from '@/data/faq';

export default function Faq() {
  return (
    <section id="preguntas" className="scroll-mt-14 border-t border-[var(--border)]">
      <div className="container px-4 py-20 md:py-28">
        <h2 className="mb-10 text-3xl font-bold tracking-[-0.03em] text-[var(--fg)] md:text-5xl">Preguntas frecuentes</h2>
        <ul className="grid border-b border-[var(--border)] md:grid-cols-2 md:gap-x-12">
          {faqItems.map((item) => (
            <li key={item.question} className="border-t border-[var(--border)] py-7">
              <h3 className="font-sans text-lg font-semibold normal-case text-[var(--fg)] md:text-xl">{item.question}</h3>
              <p className="mt-2 max-w-[60ch] text-[15px] leading-relaxed text-[var(--fg-muted)]">{item.answer}</p>
              {item.links && (
                <p className="mt-2 flex flex-wrap gap-x-5">
                  {item.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      {...(link.href.startsWith('http') && { target: '_blank', rel: 'noopener' })}
                      className="inline-block py-2 text-[14px] text-[var(--primary)] underline-offset-4 hover:underline"
                    >
                      {link.label}
                    </Link>
                  ))}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
