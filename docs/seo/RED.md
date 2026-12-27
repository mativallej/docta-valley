# La red: Docta Valley, matiasvallejos.com y Tegu

Los tres sitios tienen una relación real: Matías fundó los dos proyectos, y Tegu es una startup de la comunidad.
Los enlaces la cuentan una vez, donde a un lector le sirve.

| Desde | Hacia | Dónde | `rel` |
|---|---|---|---|
| Docta Valley | matiasvallejos.com | Home, "¿Quién fundó Docta Valley?" | normal |
| Docta Valley | matiasvallejos.com | `/members`, su ficha | normal |
| Docta Valley | tegu.ar | Directorio de startups | normal |
| Docta Valley | tegu.ar | Sponsors | `sponsored` |
| matiasvallejos.com | Docta Valley | Home, caso de estudio, proyecto | normal |
| matiasvallejos.com | tegu.ar | Home, caso de estudio, proyecto | normal |
| tegu.ar | matiasvallejos.com | `/building-in-public` | sin tocar |
| tegu.ar | Docta Valley | No existe | sin tocar |

## Los identificadores

Cada entidad se nombra con el `@id` que publica su propio sitio:

- Matías: `https://www.matiasvallejos.com/#person`
- Docta Valley: `https://www.doctavalley.com.ar/#org`
- Tegu: `https://tegu.ar/#organization`

Es consistencia entre los tres grafos. Google no documenta que una `@id` externa mejore el ranking.

## El límite

La política de spam de Google nombra *"Excessive link exchanges"* y las páginas hechas solo para enlazarse entre sí.
Por eso acá no va:

- Un enlace cruzado en el footer de todas las páginas.
- Un texto ancla con la consulta exacta, repetido.
- Una página cuyo único fin sea enlazar.

**Y lo que esta red no hace:** tres sitios del mismo dueño enlazándose ayudan a que se entienda quién es quién, pero no reemplazan enlaces de terceros. Esos están en el [`ROADMAP`](ROADMAP.md).
