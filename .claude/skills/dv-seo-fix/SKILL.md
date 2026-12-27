---
name: dv-seo-fix
description: "Aplica en Docta Valley los hallazgos de una auditoría de SEO: titles, descriptions, JSON-LD, sitemap, redirects, enlaces internos y páginas ya aprobadas. Trabaja en una rama, verifica con lint, tipos, build y el trip-wire. Solo a pedido, nunca agendada. Usar con: 'aplicá el audit de Docta', 'arreglá los hallazgos', 'publicá la página del evento', 'sumá la página de la startup'."
---

# dv-seo-fix

La mitad que escribe. `dv-seo-audit` mide.

## Antes

Leé el último audit, `docs/seo/ROADMAP.md` y `DECISIONES.md`. **Un ítem bloqueado por una decisión abierta no se ejecuta:** nombrá la decisión y seguí con el próximo. Máximo 5 cambios por vuelta.

## Reglas

- **Ningún hecho nuevo sobre la comunidad o una persona.** Sale de `src/data/`, de `DECISIONES.md` o de lo que Matías escriba en la conversación.
- **El JSON-LD no dice nada que la página no muestre.**
- **Una URL no se borra.** `permanent: true` en `next.config.ts` y fuera del sitemap, en el mismo commit.
- **Una página nueva necesita** contenido que ninguna otra tenga, `title` de hasta 60, `description` de hasta 155, canónica, un `h1`, entrada en `app/sitemap.ts` y un enlace interno.
- **Los enlaces entre los tres sitios** siguen `docs/seo/RED.md`.

## Página de evento

`/eventos/<slug>`, desde `src/data/events.ts`. JSON-LD de `Event` con `name`, `startDate` con hora y zona (`-03:00`) y `location` de tipo `Place` con dirección. Si falta la dirección, se pide. Cuando pasa, la página queda y se le suma el resumen: no se borra.

## Verificar

Todo contra un build local, antes de cada push:

    npm run lint && npx tsc --noEmit && npm run build
    npm run start & node scripts/seo-watch.mjs --base http://localhost:3000

Mirá la página en 375 px de ancho. Si se rompe una invariante que antes pasaba, el sospechoso es el cambio.

## Cerrar

Actualizá `ROADMAP.md`. En `ANTIPATRONES.md` el estado pasa a `ARREGLADO`; `LIMPIO` recién cuando lo sirve producción. No edites audits. Si funcionó o no, lo dice el audit siguiente, a los 21 días.
