import { ADD_STARTUP_URL, communityStats, WHATSAPP_URL } from '@/data/community';

export interface FaqItem {
  question: string;
  answer: string;
  links?: { label: string; href: string }[];
}

const builders = communityStats.find((stat) => stat.label === 'builders')?.value.replace('+', '');

/**
 * Cada respuesta se entiende sola, sin la pregunta anterior: así la puede citar un buscador o un modelo.
 * Solo van hechos que ya están en el sitio o que cerró Matías en docs/seo/DECISIONES.md.
 */
export const faqItems: FaqItem[] = [
  {
    question: '¿Qué es Docta Valley?',
    answer: `Docta Valley es una comunidad de founders y builders tech de Córdoba, Argentina. Nació en enero de 2025 y reúne a más de ${builders} personas que comparten lo que construyen, se ayudan y lanzan startups desde la ciudad.`,
  },
  {
    question: '¿Cómo me sumo a la comunidad?',
    answer:
      'Entrás al grupo de WhatsApp de Docta Valley y te presentás: quién sos y qué estás construyendo. Ahí se anuncian primero los encuentros.',
    links: [{ label: 'Entrar al grupo de WhatsApp', href: WHATSAPP_URL }],
  },
  {
    question: '¿Tiene costo?',
    answer: 'No. Sumarse a Docta Valley es gratis.',
  },
  {
    question: '¿Necesito tener una startup?',
    answer:
      'No. Docta Valley es para quien tiene una startup andando, para quien tiene una idea y para quien tiene ganas de construir. Hay founders, builders e inversores.',
  },
  {
    question: '¿Hacen eventos presenciales en Córdoba?',
    answer: 'Sí. Docta Valley organiza meetups, asados y after offices para founders y builders en la ciudad de Córdoba.',
    links: [{ label: 'Ver los eventos', href: '/eventos' }],
  },
  {
    question: '¿Quién fundó Docta Valley?',
    answer: 'Docta Valley la fundaron Matias Vallejos, founder de Tegu, y Lucas Nasich, founder de Mercantis.',
    links: [
      { label: 'Matias Vallejos', href: 'https://www.matiasvallejos.com' },
      { label: 'Lucas Nasich', href: 'https://linkedin.com/in/lucasnasich' },
    ],
  },
  {
    question: '¿Cómo sumo mi startup al directorio?',
    answer: 'Nos escribís por email contando qué hace tu startup y quién la fundó, y la sumamos al directorio de startups de Córdoba.',
    links: [
      { label: 'Sumar mi startup', href: ADD_STARTUP_URL },
      { label: 'Ver el directorio', href: '/startups' },
    ],
  },
];
