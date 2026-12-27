import { SITE } from 'src/config';
import { communityEvents } from '@/data/events';
import { communityStartups } from '@/data/startups';
import { faqItems } from '@/data/faq';
import { socialItems } from '@/data/layout';

export const dynamic = 'force-static';

/** Se genera desde src/data: un llms.txt escrito a mano queda viejo sin que nadie lo note. */
export function GET() {
  const url = `https://${SITE.origin}`;
  const text = `# ${SITE.name}

> ${SITE.description}

${faqItems.map((item) => `## ${item.question}\n\n${item.answer}`).join('\n\n')}

## Páginas

- [Inicio](${url}/)
- [Eventos](${url}/eventos): encuentros de la comunidad en Córdoba
- [Startups](${url}/startups): directorio de startups de la comunidad
- [Miembros](${url}/members): founders, builders e inversores

## Startups de la comunidad

${communityStartups.map((s) => `- ${s.links.website ? `[${s.name}](${s.links.website})` : s.name}: ${s.description}`).join('\n')}

## Eventos realizados

${communityEvents
  .filter((e) => e.completed)
  .map((e) => `- ${e.date}: ${e.title}. ${e.description ?? ''}`.trim())
  .join('\n')}

## Contacto

- Email: doctavalley@gmail.com
${socialItems.map((item) => `- ${item.label}: ${item.href}`).join('\n')}
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
