# Decisiones

Las cierra Matías. Solo se agrega: una decisión que cambia se anota abajo de la vieja.

| # | Decisión | Estado |
|---|---|---|
| D-01 | Decir que la comunidad es "sin fines de lucro" | Cerrada, confirmar la redacción |
| D-02 | ¿Sumarse es gratis? | **Abierta** |
| D-03 | Umbral para publicar una página por startup | **Abierta** |
| D-04 | Guía de comunidades tech de Córdoba | **Abierta** |
| D-05 | Página por evento | Cerrada |
| D-06 | Enlace de sponsor a Tegu | Cerrada |

## D-01 · "Sin fines de lucro"

Matías lo escribió el 2026-12-27 al describir la comunidad. El sitio lo dice en la description, en las preguntas frecuentes y en `llms.txt`.
Describe cómo funciona, no una figura legal: por eso el JSON-LD no declara `nonprofitStatus`.
**Falta:** confirmar que la frase va así. Se cambia en `src/config.js` y `src/data/faq.ts`.

## D-02 · ¿Sumarse es gratis?

doctabuilders contesta *"No. Sumarte es gratis"* en su sitio. Nosotros no lo decimos en ningún lado, y es una pregunta que la gente hace.
**Respuesta esperada:** sí o no. Con un sí se agrega la pregunta "¿Tiene costo?".

## D-03 · Página por startup

Founders, Inc. y South Park Commons tienen una página por empresa. Nosotros tenemos 11 startups con una línea cada una: publicarlas así serían 11 páginas vacías.
**Recomendación:** publicar `/startups/<nombre>` solo cuando el founder conteste tres preguntas (qué problema resuelve, en qué está hoy, qué le dio la comunidad) y sumen al menos 150 palabras propias. Empezar por tres.

## D-04 · Guía de comunidades tech de Córdoba

Una página honesta que liste las comunidades de la ciudad, incluidas las otras, con qué hace cada una. Es el formato que un buscador y un modelo citan para *"qué comunidades hay en Córdoba"*.
**El costo:** enlazar a competidores. **Recomendación:** hacerla, con criterio de inclusión a la vista y aclarando que la escribe Docta Valley.

## D-05 · Página por evento, cerrada el 2026-12-27

Google pide una URL por evento y desaconseja marcar un listado. Los cinco eventos pasados tienen una línea cada uno, así que viven en `/eventos` sin JSON-LD de `Event`.
**El próximo evento estrena `/eventos/<slug>`** con su JSON-LD, y después del encuentro se le suman fotos y resumen.

## D-06 · Enlace de sponsor a Tegu, cerrada el 2026-12-27

El enlace de la sección Sponsors lleva `rel="sponsored"` y se queda así: es lo que pide Google para un sponsoreo. El enlace que cuenta es el del directorio de startups, donde Tegu está por ser una startup de la comunidad.
