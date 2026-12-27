#!/usr/bin/env node
// seo-watch: el trip-wire de doctavalley.com.ar. Node puro, sin dependencias ni credenciales.
//
//   node scripts/seo-watch.mjs                                 # produccion
//   node scripts/seo-watch.mjs --base http://localhost:3000    # un build local
//   node scripts/seo-watch.mjs --append                        # suma la fila a la serie
//   node scripts/seo-watch.mjs --json
//
// Mide, no interpreta (eso es la skill dv-seo-audit) y no lee Search Console.
// Sale con 1 si se rompe una invariante de docs/seo/ANTIPATRONES.md y con 2 si no pudo medir.
import { readFile, writeFile } from 'node:fs/promises';

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};

const PROD = 'https://www.doctavalley.com.ar';
const BASE = opt('base', PROD).replace(/\/$/, '');
const SERIES = 'docs/seo/measure/weekly-seo-watch.md';
const MAX_TITLE = 60;
const MAX_DESCRIPTION = 155;
const CANARIES = ['/', '/eventos', '/startups', '/members'];

// Los enlaces que sostienen la red de tres sitios (docs/seo/RED.md). `follow: true` exige que al menos
// un enlace no lleve nofollow ni sponsored.
const NETWORK = [
  { from: `${BASE}/`, to: 'https://www.matiasvallejos.com', follow: true },
  { from: `${BASE}/members`, to: 'https://www.matiasvallejos.com', follow: true },
  { from: `${BASE}/startups`, to: 'https://tegu.ar', follow: true },
  { from: 'https://www.matiasvallejos.com/', to: PROD, follow: true },
  { from: 'https://www.matiasvallejos.com/case-study/docta-valley', to: PROD, follow: true },
];

const failures = [];
const fail = (id, message) => failures.push(`[${id}] ${message}`);

async function get(url) {
  for (let attempt = 0; ; attempt++) {
    try {
      const res = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(15000) });
      return { status: res.status, location: res.headers.get('location'), body: await res.text() };
    } catch (error) {
      if (attempt === 1) throw new Error(`${url}: ${error.message}`);
    }
  }
}

const decode = (s) =>
  s.replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
// El payload RSC del final repite el documento: sin sacar los <script>, todo conteo sale doble.
const visible = (html) => html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, ' ');
const attr = (tag, name) => decode(tag.match(new RegExp(`\\b${name}="([^"]*)"`, 'i'))?.[1] ?? '');
const tags = (html, name) => html.match(new RegExp(`<${name}\\b[^>]*>`, 'gi')) ?? [];
const trim = (url) => url.replace(/\/$/, '');

function jsonLd(html, url) {
  const nodes = [];
  for (const [, raw] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(raw);
      nodes.push(...(data['@graph'] ?? [data]));
    } catch {
      fail('A1', `${url} sirve un JSON-LD que no parsea`);
    }
  }
  return nodes;
}

async function inspect(url) {
  const { status, body } = await get(url);
  if (status !== 200) {
    fail('C1', `el sitemap ofrece ${url} y devuelve ${status}`);
    return null;
  }
  const html = visible(body);
  const metas = tags(html, 'meta');
  const canonical = tags(html, 'link').find((t) => attr(t, 'rel') === 'canonical');
  const page = {
    path: new URL(url).pathname,
    title: decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? ''),
    description: attr(metas.find((t) => attr(t, 'name') === 'description') ?? '', 'content'),
    canonical: canonical ? attr(canonical, 'href') : '',
    noindex: metas.some((t) => /^(robots|googlebot)$/.test(attr(t, 'name')) && /noindex/.test(attr(t, 'content'))),
    h1: tags(html, 'h1').length,
    types: jsonLd(body, url).map((n) => n['@type']),
  };
  if (!page.title) fail('B1', `${page.path} no sirve <title>`);
  if (page.title.length > MAX_TITLE) fail('B1', `${page.path} title de ${page.title.length} (tope ${MAX_TITLE})`);
  if (!page.description) fail('B2', `${page.path} no sirve description`);
  if (page.description.length > MAX_DESCRIPTION)
    fail('B2', `${page.path} description de ${page.description.length} (tope ${MAX_DESCRIPTION})`);
  if (page.h1 !== 1) fail('B3', `${page.path} tiene ${page.h1} h1`);
  if (page.noindex) fail('C1', `${page.path} esta en el sitemap con noindex`);
  if (trim(page.canonical) !== trim(PROD + page.path)) fail('C2', `${page.path} canonicaliza a "${page.canonical}"`);
  return page;
}

async function network({ from, to, follow }) {
  const { status, body } = await get(from);
  const links = tags(visible(body), 'a').filter((t) => trim(attr(t, 'href')) === to);
  const good = links.filter((t) => !follow || !/nofollow|sponsored|ugc/.test(attr(t, 'rel')));
  const ok = status === 200 && good.length > 0;
  if (!ok) fail('D1', `${from} no enlaza directo y con follow a ${to}`);
  return { from, to, ok };
}

async function main() {
  const [sitemap, robots, llms, missing] = await Promise.all(
    ['/sitemap.xml', '/robots.txt', '/llms.txt', '/no-existe-fake-12345'].map((path) => get(BASE + path)),
  );
  const urls = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => BASE + new URL(m[1]).pathname);
  // Control positivo: un sitemap vacio es un comando roto o un sitio roto, nunca una buena noticia.
  if (urls.length === 0) throw new Error(`sitemap.xml devolvio ${sitemap.status} y ninguna URL`);

  const [pages, canaries, links] = await Promise.all([
    Promise.all(urls.map(inspect)).then((list) => list.filter(Boolean)),
    Promise.all(CANARIES.map(async (path) => ({ path, status: (await get(BASE + path)).status }))),
    Promise.all(NETWORK.map(network)),
  ]);

  for (const c of canaries) if (c.status !== 200) fail('C1', `${c.path} devolvio ${c.status}`);
  if (missing.status !== 404) fail('C3', `una ruta inexistente devuelve ${missing.status}`);
  if (robots.status !== 200 || !/^Sitemap:/im.test(robots.body)) fail('C4', 'robots.txt falta o no referencia el sitemap');
  if (/^Disallow:\s*\/\s*$/im.test(robots.body)) fail('C4', 'robots.txt bloquea el sitio entero');
  if (llms.status !== 200) fail('C5', `llms.txt devolvio ${llms.status}`);
  for (const key of ['title', 'description']) {
    const values = pages.map((p) => p[key]);
    for (const value of new Set(values.filter((v, i) => v && values.indexOf(v) !== i)))
      fail('B4', `${key} repetido: "${value}"`);
  }
  const home = pages.find((p) => p.path === '/');
  for (const type of ['Organization', 'WebSite'])
    if (!home?.types.includes(type)) fail('A1', `la home no declara ${type}`);

  const date = new Date().toISOString().slice(0, 10);
  const linksOk = links.filter((l) => l.ok).length;
  if (args.includes('--json')) {
    console.log(JSON.stringify({ date, base: BASE, pages, canaries, links, failures }, null, 2));
  } else {
    console.log(`seo-watch ${date} ${BASE}\n`);
    for (const p of pages)
      console.log(`${p.path.padEnd(10)} title ${p.title.length} · description ${p.description.length} · ${p.types.join(', ') || 'sin JSON-LD'}`);
    console.log(`\nRed de sitios  ${linksOk}/${links.length} enlaces`);
    console.log(failures.length ? `\n${failures.length} invariantes rotas:\n  ${failures.join('\n  ')}` : '\nSin invariantes rotas.');
  }

  if (args.includes('--append')) {
    if (BASE !== PROD) throw new Error('--append solo registra produccion');
    const row = `| ${date} | ${urls.length} | ${pages.length} | ${home?.types.includes('Organization') ? 'si' : 'no'} | ${linksOk}/${links.length} | ${failures.length} |`;
    await writeFile(SERIES, `${(await readFile(SERIES, 'utf8')).trimEnd()}\n${row}\n`);
  }
  process.exitCode = failures.length ? 1 : 0;
}

main().catch((error) => {
  console.error(`No se pudo medir. ${error.message}`);
  process.exitCode = 2;
});
