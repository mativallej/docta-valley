# Research: cómo posicionan las comunidades y las marcas tipo Founders, Inc.

**2026-12-27.** Hecho con búsqueda web y mirando los sitios, no con Perplexity: no hay conector en la sesión. Matías lo corrió después: ver el final.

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

## Qué sumó el research de Perplexity

Informe completo: [`perplexity-2026-12-27.md`](perplexity-2026-12-27.md). Lo que cambiaba el plan lo comprobamos el mismo día:

| Lo que dice | Qué encontramos |
|---|---|
| La home dice "+200 personas" | **Ya no.** Producción dice +300 |
| Las startups y las fechas no se leen en la home | **Se leen.** Están como texto en el HTML de producción. Falta ver con la inspección de URL de Search Console qué recibió Google |
| Nexa nos muestra con 200 miembros y 0 eventos | **Confirmado.** doctabuilders figura con 40 miembros |
| Argentina.dev lista a doctabuilders y tiene formulario de alta | **Confirmado.** Nosotros no estamos entre las comunidades aliadas |
| Los rastreadores de IA pueden estar bloqueados | **No por user-agent:** OAI-SearchBot, PerplexityBot, Googlebot y ClaudeBot reciben 200. No se probó desde sus IP |
| No encontró las fechas de los encuentros #5 y #6 | Luma dice 6 y 13 de junio de 2025, igual que `src/data/events.ts` |
| Hay un "Cowork + After Office" en DOCBA, viernes 4 de diciembre | **Sin confirmar.** El enlace que cita lleva al encuentro del 6 de junio de 2025. El 4 de diciembre de 2026 fue viernes. Lo tiene que decir Matías |

Lo que confirma: nadie publica una fórmula para que una IA recomiende una comunidad, y los referentes se apoyan en eventos con página propia, personas visibles y aliados que los nombran.
