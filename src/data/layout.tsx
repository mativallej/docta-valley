export interface NavItem {
  label: string;
  href: string;
  showOnHeader?: boolean;
  showOnFooter?: boolean;
  icon?: React.ReactNode;
}

export const navItems: NavItem[] = [
  { label: 'Comunidad', href: '/#comunidad', showOnHeader: true, showOnFooter: true },
  { label: 'Eventos', href: '/eventos', showOnHeader: true, showOnFooter: true },
  { label: 'Startups', href: '/startups', showOnHeader: true, showOnFooter: true },
  { label: 'Miembros', href: '/members', showOnHeader: true, showOnFooter: true },
  { label: 'Sponsors', href: '/#sponsors', showOnHeader: true, showOnFooter: true },
];

export interface SocialItem {
    label: string,
    href: string
}

export const socialItems: SocialItem[] = [
    { label: 'X', href: 'https://x.com/doctavalley' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/doctavalley' },
    { label: 'WhatsApp', href: 'https://chat.whatsapp.com/KfBZXVDwrzuIs1HbrvvmSb' }
]
