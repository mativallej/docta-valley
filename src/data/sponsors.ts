export interface Sponsor {
  name: string;
  url: string;
  /** Ruta dentro de /public. Usar un logo claro con fondo transparente para el hero. */
  logo?: string;
  /** Isotipo sin texto, en verde oscuro y con fondo transparente: en la grilla se muestra junto al nombre. */
  icon?: string;
  /** Una línea corta que acompaña al sponsor principal en el hero. */
  tagline?: string;
}

/** Sponsor principal: ocupa la franja del hero. Con `null` el espacio se ofrece como disponible. */
export const heroSponsor: Sponsor | null = null;

/** Resto de los sponsors: se muestran en la grilla de la sección Sponsors. */
export const sponsors: Sponsor[] = [{ name: 'Tegu', url: 'https://tegu.ar', icon: '/logos/tegu-sponsor.png' }];
