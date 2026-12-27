# Antipatrones

Cómo se rompe esto, si lo tenemos hoy y qué lo detecta. El código es el que imprime `scripts/seo-watch.mjs`.

**Estados:** `DETECTADO` en producción · `ARREGLADO` en la rama, falta desplegar · `LIMPIO` · `NO MEDIDO`.
Un arreglo sin desplegar no está limpio.

| Código | Invariante | Estado al 2026-12-27 | Guardia |
|---|---|---|---|
| A1 | La home declara `Organization` y `WebSite`, y todo JSON-LD parsea | ARREGLADO | trip-wire |
| A2 | Ningún dato del JSON-LD falta en el HTML visible o en `src/data` | LIMPIO | revisión |
| A3 | `Event` solo va en la página de un único evento | LIMPIO | revisión |
| B1 | `<title>` propio, 60 caracteres o menos | LIMPIO | trip-wire |
| B2 | `description` propia, 155 o menos | LIMPIO | trip-wire |
| B3 | Un `<h1>` por página | LIMPIO | trip-wire |
| B4 | Ningún title ni description repetido | LIMPIO | trip-wire |
| B5 | El texto dice "Córdoba, Argentina" donde pueda confundirse con España | ARREGLADO | revisión |
| C1 | El sitemap solo ofrece URLs en 200 e indexables | LIMPIO | trip-wire |
| C2 | Cada página se canonicaliza a sí misma en `www` | LIMPIO | trip-wire |
| C3 | Una ruta inexistente devuelve 404 | LIMPIO | trip-wire |
| C4 | `robots.txt` deja entrar y referencia el sitemap | LIMPIO | trip-wire |
| C5 | `/llms.txt` responde y sale de `src/data` | ARREGLADO | trip-wire |
| C6 | Un cambio de URL permanente usa 308, no 307 | ARREGLADO en `/events` | revisión |
| D1 | Los enlaces de la red van directo al host canónico, sin salto | ARREGLADO | trip-wire |
| D2 | Un sponsoreo lleva `rel="sponsored"` | LIMPIO | revisión |
| E1 | Hay un evento futuro o de los últimos 60 días publicado | **DETECTADO** | revisión |
| E2 | Las cifras de la comunidad coinciden en los tres sitios | ARREGLADO | revisión |
| F1 | Core Web Vitals de campo | NO MEDIDO | ninguna |

## Los que necesitan contexto

**C6.** `/blog`, `/guias` y `/mentorias` redirigen a la home con 307. Quedan así a propósito: son secciones que pueden volver.

**E1.** Es el más caro de la lista. Una comunidad cuyo último encuentro publicado tiene 18 meses parece cerrada, para una persona y para un modelo. No se arregla con código: se arregla cargando el próximo evento en `src/data/events.ts`.

**E2.** El 2026-12-27 había 200, 240 y 300 miembros, y 4 y 6 eventos, según la página. La fuente es `src/data/community.ts`. Los otros sitios copian de acá.

## Trampas al medir (heredadas de Tegu)

- **Un resultado vacío no es buena noticia** hasta correr el comando donde el dato existe.
- **El HTML de Next repite todo** en el payload del final. Hay que sacar los `<script>` antes de contar.
- **Dos exports con ventanas distintas no se comparan**, y nada falla cuando lo hacés.
- **Con pocos datos, tres clics no son una señal.**
- **Rankear no alcanza:** en Tegu, la mejor posición era en las consultas que menos importaban.
