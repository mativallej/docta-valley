# Roadmap

**Última revisión:** 2026-12-27. Máximo 5 cambios de código por vuelta, para poder leer qué movió qué.

## 1. Lo que solo puede hacer Matías

| # | Qué | Tiempo | Por qué |
|---|---|---|---|
| 1 | **Search Console** para `doctavalley.com.ar`: verificar por DNS, enviar `sitemap.xml` y pedir la indexación de `/` y `/eventos` | 15 min | Sin esto no se mide nada |
| 2 | **Publicar el próximo encuentro** con fecha, lugar y Luma | | E1, el hallazgo más caro |
| 3 | Contestar [D-03](DECISIONES.md) | 5 min | Desbloquea el punto 3 |
| 4 | **Pedir enlaces a los que ya nos conocen:** las 11 startups del directorio ("Parte de Docta Valley"), las sedes, con una nota del encuentro como la de [Darwoft con BeerJS](https://www.darwoft.com/es/events/beerjsatdarwoft), y la ficha de TechHubsAr | 1 h | Son enlaces de terceros y son genuinos |
| 5 | **Corregir la ficha de [Nexa](https://nexa.builders/comunidades/docta-valley):** más de 300 miembros, enlace a `https://www.doctavalley.com.ar` y el calendario de Luma | 30 min | Hoy dice 200 miembros y 0 eventos |
| 6 | **Sumar la comunidad a [Argentina.dev](https://argentinadev.com/)** | 15 min | doctabuilders ya está; el alta es un formulario |
| 7 | Pedir que evalúen sumarnos a los mapas institucionales: CorLab (Córdoba Startup Monitor), Agencia Innovar y Emprender, ASETEC | 1 h | No hay alta pública: es un pedido, no un trámite |
| 8 | Confirmar si hubo un encuentro en DOCBA el 4 de diciembre de 2026 | 1 min | Si existió, va a `src/data/events.ts` y corrige E1 |
| 9 | Correr el [panel de AEO](measure/aeo-panel.md) | 20 min por mes | ChatGPT y Perplexity no tienen API gratis |

## 2. Hecho en la rama, falta desplegar

Titles y descriptions con la consulta, JSON-LD, `/eventos`, preguntas frecuentes, `/llms.txt`, enlaces directos entre sitios, trip-wire semanal.
Pasa a "cerrado" recién con un número posterior.

## 3. Lo próximo en código

| Orden | Qué | Bloqueado por |
|---|---|---|
| 1 | `/eventos/<slug>` con JSON-LD de `Event` | Que haya un próximo evento |
| 2 | Tres páginas de startup | D-03 y las respuestas de los founders |
| 3 | Resumen con fotos de los encuentros pasados | Material de Matías |

## Lo que no vamos a hacer

- Páginas por barrio o por rol ("comunidad de diseñadores en Córdoba") sin nada detrás: son páginas puerta.
- Una guía que liste a las otras comunidades de Córdoba (D-04).
- Artículos genéricos sobre emprender.
- Comprar o intercambiar enlaces.
