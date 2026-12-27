# Roadmap

**Última revisión:** 2026-12-27. Máximo 5 cambios de código por vuelta, para poder leer qué movió qué.

## 1. Lo que solo puede hacer Matías

| # | Qué | Tiempo | Por qué |
|---|---|---|---|
| 1 | **Search Console** para `doctavalley.com.ar`: verificar por DNS, enviar `sitemap.xml` y pedir la indexación de `/` y `/eventos` | 15 min | Sin esto no se mide nada |
| 2 | **Publicar el próximo encuentro** con fecha, lugar y Luma | | E1, el hallazgo más caro |
| 3 | Contestar [D-03](DECISIONES.md) | 5 min | Desbloquea el punto 3 |
| 4 | **Pedir enlaces a los que ya nos conocen:** las 11 startups del directorio ("Parte de Docta Valley"), los lugares donde se hicieron los encuentros y la ficha de TechHubsAr | 1 h | Son enlaces de terceros y son genuinos |
| 5 | Pedir que nos sumen a los mapas del ecosistema: CorLab (Córdoba Startup Monitor), ASETEC, StartupBlink | 1 h | Son las fuentes que hoy ganan las consultas genéricas |
| 6 | Correr el [panel de AEO](measure/aeo-panel.md) | 20 min por mes | ChatGPT y Perplexity no tienen API gratis |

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
