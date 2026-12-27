---
name: dv-seo-audit
description: "Audita el SEO y el AEO de Docta Valley (doctavalley.com.ar) y escribe un reporte fechado en docs/seo/audit/. Cruza el sitio en producción, los exports de Search Console, el panel de AEO y a los competidores contra docs/seo/ANTIPATRONES.md y DECISIONES.md. Solo mide: no toca app/ ni src/. Usar con: 'auditá el SEO de Docta', 'cómo venimos de SEO', 'aparecemos cuando buscan comunidad en Córdoba', 'reporte de AEO', 'qué hace doctabuilders'."
---

# dv-seo-audit

Contesta una pregunta: **quien busca una comunidad de founders y builders en Córdoba, Argentina, ¿nos encuentra antes que a otra?**

## Antes de empezar

1. Leé `docs/seo/README.md`, `DECISIONES.md`, `ANTIPATRONES.md` y el último archivo de `audit/`.
2. Buscá el export más nuevo en `docs/seo/data/gsc/` y la última fila de `measure/aeo-panel.md`.
3. **Si falta algo o tiene más de 35 días, pedilo en un solo mensaje** y decí qué hallazgo se pierde sin eso. Si te dicen que sigas igual, el hueco va en el encabezado del reporte.

## Medir

1. `node scripts/seo-watch.mjs --append`. Es la fila de la semana.
2. **Search Console:** separá marca (`docta valley`, `doctavalley`) de no marca. Lo que importa es la no marca que combine comunidad, founders, startups, meetup o eventos con Córdoba. Mirá qué URL se la lleva.
3. **La sonda:** repetí las consultas de "Sonda de búsqueda" y sumá filas. No es Google: no la presentes como posición.
4. **Competencia:** `doctabuilders.tech` y quien aparezca en la sonda. URLs en sitemap, último evento, qué página gana.
5. **Actividad:** fecha del último y del próximo evento en `src/data/events.ts`.
6. **Las revisiones a mano** de `ANTIPATRONES.md` (A2, A3, B5, D2, E1, E2).

## Cruzar

- ¿La página con impresiones es la que contesta esa consulta?
- ¿Rankeamos y nadie entra? Es el title. ¿No rankeamos? Es contenido o autoridad.
- ¿Lo que se aplicó hace más de 21 días movió algo? Compará solo exports de la misma ventana.

## Escribir

`docs/seo/audit/audit-YYYY-MM-DD.md`: qué cambió desde el anterior, hallazgos con evidencia al lado, qué no se midió y **como máximo 5 acciones**, separando las de código de las de Matías. Actualizá la columna de estado de `ANTIPATRONES.md`.

## Reglas

- No se toca `app/` ni `src/`. Eso es `dv-seo-fix`.
- Un número sin fuente no entra. "No medido" es una respuesta válida.
- Un criterio que no existe se agrega como pregunta en `DECISIONES.md`, no se inventa.
- Con pocos datos, decilo: tres clics no son una tendencia.
