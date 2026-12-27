---
name: dv-measure-snapshot
description: "Recibe un export de Search Console de doctavalley.com.ar, comprueba que la ventana sea de 3 meses antes de guardarlo, lo archiva en docs/seo/data/gsc/ y suma la fila a la serie mensual. También registra las respuestas del panel de AEO. No interpreta. Usar con: 'bajé el export de Docta', 'guardá el export de Search Console', 'corrí el panel de AEO'."
---

# dv-measure-snapshot

Un export vale por poder compararse con el siguiente. Lo que rompe eso es una ventana distinta, y nada avisa.

## Export de Search Console

1. **Primero la ventana.** `Filters.csv` tiene que decir `Date,Last 3 months` y búsqueda Web (o su equivalente en español). Si dice otra cosa, no lo guardes: explicá qué ventana tiene y pedilo de nuevo.
2. Comprobá que las URLs de `Pages.csv` sean de `doctavalley.com.ar`.
3. Guardalo sin editar en `docs/seo/data/gsc/performance-YYYY-MM-DD/`, con la fecha del export. Si alguna consulta trae un teléfono o un email, avisá antes de guardar.
4. Sumá la fila a `docs/seo/measure/search-console.md`. Los totales salen de `Chart.csv`; `Queries.csv` omite las consultas anónimas y no suma el total.

**Cómo se baja:** Search Console → Rendimiento → Resultados de búsqueda → fecha: últimos 3 meses → Exportar → CSV.

## Panel de AEO

Pedí las respuestas de las doce preguntas por motor y sumá una fila por motor a `docs/seo/measure/aeo-panel.md`. Nunca completes una respuesta que no te pasaron.

No interpreta: qué significa un número es de `dv-seo-audit`.
