/** Las fechas llegan como YYYY-MM-DD (UTC); formatear en UTC evita que en Argentina se muestre el día anterior. */
export function formatEventDate(date: string) {
  return new Date(date).toLocaleDateString('es-AR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
