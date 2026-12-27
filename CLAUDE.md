# CLAUDE.md: Docta Valley

Sitio de Docta Valley, comunidad de founders y builders tech de Córdoba, Argentina.
Next.js 15 (App Router) + React 18 + Tailwind 3. Dominio canónico: `https://www.doctavalley.com.ar`.

## Comandos

- `npm run dev`, `npm run build`, `npm run lint`, `npx tsc --noEmit`
- `node scripts/seo-watch.mjs`: trip-wire de SEO contra producción. Con `--base http://localhost:3000`, contra un build local.

## Dónde vive cada cosa

- **Contenido:** `src/data/` (eventos, startups, miembros, sponsors, preguntas frecuentes). Se edita ahí y en ningún otro lado.
- **Datos estructurados:** `src/lib/schema.ts`. **Metadata base:** `src/config.js`.
- **`/llms.txt`** se genera desde `src/data/`. No se escribe a mano.
- **Rutas:** `/`, `/eventos`, `/startups`, `/members`.

## SEO y AEO

La puerta es [`docs/seo/README.md`](docs/seo/README.md). Leela antes de tocar metadata, JSON-LD, sitemap, robots o redirects.

- **Un hecho sobre la comunidad o sobre una persona sale de `src/data/` o de `docs/seo/DECISIONES.md`.** Si no está, se pregunta.
- **Una URL no se borra: se redirige**, y sale del sitemap en el mismo commit.
- **No se publica una página sin contenido propio.** El umbral está en `DECISIONES.md`.
- Skills: `dv-seo-audit` (mide), `dv-measure-snapshot` (recibe exports), `dv-seo-fix` (aplica). El que mide no aplica.
