# Decisiones

Las cierra Matías. Solo se agrega: una decisión que cambia se anota abajo de la vieja.

| # | Decisión | Estado |
|---|---|---|
| D-01 | Decir que la comunidad es "sin fines de lucro" | Cerrada: no se dice |
| D-02 | ¿Sumarse es gratis? | Cerrada: sí |
| D-03 | Umbral para publicar una página por startup | **Abierta** |
| D-04 | Guía de comunidades tech de Córdoba | Cerrada: no se hace |
| D-05 | Página por evento | Cerrada |
| D-06 | Enlace de sponsor a Tegu | Cerrada |

## D-01 · "Sin fines de lucro"

**Cerrada por Matías el 2026-12-27: no se pone.** Ni en los textos, ni en `llms.txt`, ni en el JSON-LD.

## D-02 · ¿Sumarse es gratis?

**Cerrada por Matías el 2026-12-27: sí, y se dice.** Está en la description y en la pregunta "¿Tiene costo?".

## D-03 · Página por startup

Founders, Inc. y South Park Commons tienen una página por empresa. Nosotros tenemos 11 startups con una línea cada una: publicarlas así serían 11 páginas vacías.
**Recomendación:** publicar `/startups/<nombre>` solo cuando el founder conteste tres preguntas (qué problema resuelve, en qué está hoy, qué le dio la comunidad) y sumen al menos 150 palabras propias. Empezar por tres.

## D-04 · Guía de comunidades tech de Córdoba

**Cerrada por Matías el 2026-12-27: no se hace.** No volver a proponerla.

## D-05 · Página por evento, cerrada el 2026-12-27

Google pide una URL por evento y desaconseja marcar un listado. Los cinco eventos pasados tienen una línea cada uno, así que viven en `/eventos` sin JSON-LD de `Event`.
**El próximo evento estrena `/eventos/<slug>`** con su JSON-LD, y después del encuentro se le suman fotos y resumen.

## D-06 · Enlace de sponsor a Tegu, cerrada el 2026-12-27

El enlace de la sección Sponsors lleva `rel="sponsored"` y se queda así: es lo que pide Google para un sponsoreo. El enlace que cuenta es el del directorio de startups, donde Tegu está por ser una startup de la comunidad.
