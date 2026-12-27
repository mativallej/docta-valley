# SEO y AEO de Docta Valley

**Última revisión:** 2026-12-27 · **Línea de base:** [`audit/audit-2026-12-27.md`](audit/audit-2026-12-27.md)

## El objetivo

Que quien busque una comunidad de founders y builders en Córdoba, Argentina, encuentre
Docta Valley antes que cualquier otra. En Google y en las respuestas de ChatGPT, Perplexity y Gemini.

No se vende nada. La conversión es una sola: **que alguien entre al grupo de WhatsApp**.

## Dónde estamos

1. **Aparecemos, pero no ganamos con claridad.** En la sonda del 2026-12-27, para *"comunidad de founders y builders en Córdoba Argentina"* salimos antes que doctabuilders. En las otras cuatro consultas genéricas no salimos.
2. **Hay un competidor directo con un nombre casi igual**, `doctabuilders.tech`. Tiene 90 URLs en el sitemap, datos estructurados y un encuentro en diciembre de 2026.
3. **Nuestro último evento publicado es del 13 de junio de 2025.** Es lo que más nos cuesta, y no se arregla con código.
4. **No hay datos de Search Console.** Hasta tenerlos nada de esto puede decir "mejoró".

## Las tres reglas

- **Números reales o nada**, en el texto y en el JSON-LD.
- **Tener URL no es estar indexado.** Una página entra cuando contesta algo que ninguna otra contesta.
- **El que mide no aplica.** Y nada se declara ganado ni perdido antes de 21 días.

## El mapa

| Archivo | Qué es | Cómo se edita |
|---|---|---|
| [`ROADMAP.md`](ROADMAP.md) | Qué sigue y qué lo bloquea | Se reescribe |
| [`DECISIONES.md`](DECISIONES.md) | Preguntas que cierra Matías | Solo se agrega |
| [`ANTIPATRONES.md`](ANTIPATRONES.md) | Cómo se rompe esto y qué lo detecta | Se edita el estado |
| [`RED.md`](RED.md) | Cómo se enlazan Docta Valley, matiasvallejos.com y Tegu | Se edita |
| [`audit/`](audit/) | Fotos fechadas | Inmutables |
| [`measure/`](measure/) | Las series: semanal, AEO y Search Console | Solo se agregan filas |
| [`research/`](research/) | Investigación puntual con fuentes | Inmutable |
| [`data/`](data/README.md) | Exports crudos | No se tocan |

## El ciclo

| Cuándo | Qué | Quién |
|---|---|---|
| Lunes | `seo-watch` corre solo en GitHub Actions y se pone rojo si algo se rompe | Automático |
| Primer lunes del mes | Export de Search Console y panel de AEO | Matías, ~20 minutos |
| Después | *"Auditá el SEO"* → `dv-seo-audit` | Claude |
| Con el audit | *"Aplicá el audit"* → `dv-seo-fix`, máximo 5 cambios por vuelta | Claude |
| 21 días después | El audit siguiente dice si funcionó | Claude |

## De dónde viene

El método viene de `tegu-landing` y pasó por `matiasvallejos.com`. Los números no: ningún umbral ni cifra de esos sitios se usa acá.
