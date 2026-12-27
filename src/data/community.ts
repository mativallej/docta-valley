import { communityStartups } from '@/data/startups';

export const WHATSAPP_URL = 'https://chat.whatsapp.com/KfBZXVDwrzuIs1HbrvvmSb?mode=gi_t';

export const SPONSOR_URL = `mailto:mativallej@outlook.com?subject=${encodeURIComponent('Quiero ser sponsor de Docta Valley')}`;

export const ADD_STARTUP_URL = `mailto:matiasvallejosdev@outlook.com?subject=${encodeURIComponent('Quiero sumar mi startup a Docta Valley')}`;

export const communityStats = [
  { value: '+300', label: 'builders' },
  { value: '6', label: 'eventos' },
  { value: String(communityStartups.length), label: 'startups' },
];
