export interface Sponsor {
  name: string;
  url: string;
  /** Ruta dentro de /public. Usar un logo claro con fondo transparente para el hero. */
  logo?: string;
  /** Una línea corta que acompaña al sponsor principal en el hero. */
  tagline?: string;
}

/** Sponsor principal: ocupa la franja del hero. Con `null` el espacio se ofrece como disponible. */
export const heroSponsor: Sponsor | null = null;

/** Resto de los sponsors: se muestran en la grilla de la sección Sponsors. */
export const sponsors: Sponsor[] = [];
