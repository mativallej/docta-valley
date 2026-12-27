# Research: cómo posicionan las comunidades y las marcas tipo Founders, Inc.

**2026-12-27.** Hecho con búsqueda web y mirando los sitios, no con Perplexity: no hay conector en la sesión. El prompt para correrlo ahí está al final.

## Qué hacen las comunidades de referencia

| | Qué se ve en el sitio | Qué tomamos |
|---|---|---|
| [Founders, Inc.](https://f.inc) | 530 URLs en el sitemap: 320 en `/founders`, 199 en `/portfolio`, 5 noticias. JSON-LD de `Organization` y `Person` | El activo son **las personas y lo que construyen**, no un blog |
| [South Park Commons](https://www.southparkcommons.com) | Páginas propias para empresas, `/events` y `/faq`. La description nombra a Replit y Cognition | Presentarse por **lo que salió de ahí** |
| [doctabuilders](https://doctabuilders.tech) | 90 URLs, 85 son fichas de miembros | Una ficha vacía no suma: ver D-03 |
| [AI Tinkerers Córdoba](https://cordoba.aitinkerers.org/) | Aparece en la consulta de meetups; nosotros no | Eventos recurrentes, cada uno con su página |

Ninguna de estas marcas se apoya en artículos genéricos. **Un founder o una empresa con nombre propio es contenido que nadie más tiene.**

## Qué dice Google

- **No hay archivos ni marcado especial para aparecer en sus respuestas con IA**, e ignora `llms.txt`. Pide páginas indexadas, contenido propio y datos al día. [Fuente](https://developers.google.com/search/docs/appearance/ai-features)
- **`Organization`** va en la home o en "quiénes somos". [Fuente](https://developers.google.com/search/docs/appearance/structured-data/organization)
- **`Event`** exige una URL por evento, con lugar físico, nombre y fecha. [Fuente](https://developers.google.com/search/docs/appearance/structured-data/event)
- **Enlaces:** el intercambio excesivo y las páginas hechas para enlazarse son spam. Un sponsoreo lleva `sponsored` o `nofollow`. [Fuente](https://developers.google.com/search/docs/essentials/spam-policies)
- **El resultado enriquecido de FAQ se retiró en mayo de 2026**, según [una fuente secundaria](https://www.elementera.com/blog/google-has-removed-faq-rich-results). Por eso las preguntas van en el texto y sin `FAQPage`.

Dejamos `llms.txt` igual: se genera solo, no cuesta nada y otros agentes pueden leerlo. No se espera que mejore Google.

## Menciones contra enlaces

[Ahrefs](https://ahrefs.com/blog/ai-overview-brand-correlation/) comparó 75.000 marcas en mayo de 2025. La aparición en AI Overviews correlaciona **0,664 con menciones de la marca en la web** y **0,218 con cantidad de backlinks**.

Es correlación, la publica un vendedor de herramientas y solo mira dominios con autoridad mayor a 40, así que no describe a un sitio como el nuestro. Google advierte además contra buscar menciones artificiales. **La lectura prudente:** que nos nombren startups, lugares y medios reales vale más que sumar enlaces propios.

## Qué se desprende

1. **Actividad visible.** Un encuentro publicado por mes, cada uno con su página.
2. **Personas y startups con historia**, de a pocas y con sustancia.
3. **Que nos nombren terceros:** miembros, sedes, mapas del ecosistema, prensa local.
4. **"Founders" o "startups" siempre al lado de "builders":** solo, "builders Córdoba" trae constructoras.

## Prompt para Perplexity

En modo Research. Guardar la respuesta con sus fuentes en esta carpeta.

```text
Investigá cómo comunidades de founders y builders sin fines de lucro o con marca fuerte
(Founders Inc, South Park Commons, Buildspace, Entrepreneurs First, AI Tinkerers,
Startup Grind y comunidades locales de América Latina) ganan visibilidad en Google y en
respuestas de ChatGPT, Perplexity y Gemini.

Contexto: una comunidad de Córdoba, Argentina, con más de 300 miembros, 11 startups y
eventos presenciales. Quiere ser la primera respuesta cuando alguien busca una comunidad
de founders y builders en Córdoba, Argentina. No tiene presupuesto para anuncios.

Contestá, con fuente y fecha para cada afirmación:
1. Qué páginas les traen tráfico orgánico y qué hay en ellas.
2. Qué hicieron en su primer año para que se las conociera, con ejemplos concretos.
3. Quién las enlaza o las nombra, y cómo lo consiguieron.
4. Cómo publican sus eventos y qué hacen con la página cuando el evento ya pasó.
5. Qué evidencia hay, no opinión, de qué hace que un modelo recomiende una comunidad local.
6. Qué comunidades de founders y tecnología están activas hoy en Córdoba, Argentina,
   con fecha de su último evento.
7. Qué medios, directorios y mapas del ecosistema de Córdoba y Argentina listan comunidades.

Separá lo demostrado de lo que es recomendación de agencias. Si no encontrás datos sobre
algo, decilo. Terminá con diez acciones ordenadas por impacto y esfuerzo.
```
