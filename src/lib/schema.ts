import { SITE } from 'src/config';
import { socialItems } from '@/data/layout';
import { members } from '@/data/members';
import { communityStartups } from '@/data/startups';

const SITE_URL = `https://${SITE.origin}`;
export const ORG_ID = `${SITE_URL}/#org`;

/**
 * Los `@id` de afuera son los que esos sitios publican de sí mismos: así los tres grafos
 * (este, matiasvallejos.com y tegu.ar) hablan de las mismas entidades y no de homónimos.
 */
const EXTERNAL_IDS: Record<string, string> = {
  'Matias Vallejos': 'https://www.matiasvallejos.com/#person',
  Tegu: 'https://tegu.ar/#organization',
};

const founders = members
  .filter((member) => member.role === 'founder')
  .map((member) => ({
    '@type': 'Person',
    ...(EXTERNAL_IDS[member.name] && { '@id': EXTERNAL_IDS[member.name] }),
    name: member.name,
    sameAs: [member.links.linkedin, member.links.twitter].filter(Boolean),
    // El website de un miembro puede ser el de su empresa: solo es su `url` si es su casa propia.
    ...(EXTERNAL_IDS[member.name] && { url: member.links.website }),
  }));

/** Va solo en la home, que es donde Google recomienda describir a la organización. */
export function homeSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: SITE.name,
        url: SITE_URL,
        logo: `${SITE_URL}/docta-valley.jpg`,
        description: SITE.description,
        email: 'doctavalley@gmail.com',
        foundingDate: '2025-01-17',
        founder: founders,
        address: { '@type': 'PostalAddress', addressLocality: 'Córdoba', addressRegion: 'Córdoba', addressCountry: 'AR' },
        areaServed: {
          '@type': 'City',
          name: 'Córdoba',
          sameAs: 'https://es.wikipedia.org/wiki/C%C3%B3rdoba_(Argentina)',
        },
        sameAs: socialItems.filter((item) => item.label !== 'WhatsApp').map((item) => item.href),
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE.name,
        inLanguage: 'es-AR',
        publisher: { '@id': ORG_ID },
      },
    ],
  };
}

export function breadcrumbSchema(name: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name, item: `${SITE_URL}${path}` },
    ],
  };
}

export function startupsSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Startups de la comunidad Docta Valley',
    itemListElement: communityStartups.map((startup, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Organization',
        ...(EXTERNAL_IDS[startup.name] && { '@id': EXTERNAL_IDS[startup.name] }),
        name: startup.name,
        description: startup.description,
        ...(startup.links.website && { url: startup.links.website }),
        ...(startup.founders.length > 0 && {
          founder: startup.founders.map((founder) => ({
            '@type': 'Person',
            ...(EXTERNAL_IDS[founder.name] && { '@id': EXTERNAL_IDS[founder.name] }),
            name: founder.name,
            sameAs: founder.linkedin,
          })),
        }),
      },
    })),
  };
}
