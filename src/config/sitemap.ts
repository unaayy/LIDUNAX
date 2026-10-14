/**
 * Opciones de `@astrojs/sitemap` para LIDUNAX.
 *
 * - Un sitemap por plantilla pSEO (`sitemap-cpu-cooler-0.xml`, `sitemap-case-gpu-0.xml`, ...)
 *   más `sitemap-pages-0.xml` para hubs y páginas estáticas, todo colgando de `sitemap-index.xml`.
 *   Así Search Console reporta la indexación de cada plantilla por separado.
 * - Las rutas se clasifican con los MISMOS datos y límites que `getStaticPaths`
 *   (ver `config/pseo.ts`), por lo que el sitemap no puede desincronizarse de las páginas generadas.
 * - `lastmod` = fecha de la build.
 */
import cpusData from '../data/cpus.json';
import coolersData from '../data/coolers.json';
import gpusData from '../data/gpus.json';
import casesData from '../data/cases.json';
import psusData from '../data/psus.json';
import { PSEO_LIMITS } from './pseo';
import { getPopularGroups } from '../utils/popularCombos';

type Changefreq = 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';

interface SitemapItem {
  url: string;
  lastmod?: string;
  changefreq?: Changefreq;
  priority?: number;
  [key: string]: unknown;
}

type Slugged = { slug: string };

const L = PSEO_LIMITS;
const slugs = (list: Slugged[], limit: number) => list.slice(0, limit).map((i) => i.slug);

// Conjuntos de rutas (sin prefijo de idioma ni barras) generadas por cada plantilla
const cpuCoolerPaths = new Set<string>();
for (const cpu of slugs(cpusData, L.cpuCooler.cpus))
  for (const cooler of slugs(coolersData, L.cpuCooler.coolers)) cpuCoolerPaths.add(`${cpu}-vs-${cooler}`);

const caseGpuPaths = new Set<string>();
for (const c of slugs(casesData, L.caseGpu.cases))
  for (const g of slugs(gpusData, L.caseGpu.gpus)) caseGpuPaths.add(`${c}-vs-${g}`);

const psuGpuCpuPaths = new Set<string>();
for (const p of slugs(psusData, L.psuGpuCpu.psus))
  for (const g of slugs(gpusData, L.psuGpuCpu.gpus))
    for (const c of slugs(cpusData, L.psuGpuCpu.cpus)) psuGpuCpuPaths.add(`${p}-vs-${g}-vs-${c}`);

// Combinaciones populares (las mismas que el módulo de enlazado interno) -> más prioridad
const barePath = (href: string) => href.replace(/^\/en(?=\/)/, '').replace(/^\/+|\/+$/g, '');
const popularPaths = new Set(
  getPopularGroups('es', '').flatMap((g) => g.links.map((l) => barePath(l.href))),
);

// Hubs de la web (buscadores / herramientas)
const hubPaths = new Set(['cpu-refrig', 'gpu-caja', 'fuente-psu', 'full-pc', 'build']);
const legalPaths = new Set(['privacidad', 'aviso-legal', 'contacto']);

const toBarePath = (url: string) => barePath(new URL(url).pathname);

type Kind = 'cpu-cooler' | 'case-gpu' | 'psu-gpu-cpu' | 'hub' | 'home' | 'legal' | 'other';

function classify(url: string): Kind {
  const path = toBarePath(url);
  if (path === '') return 'home';
  if (cpuCoolerPaths.has(path)) return 'cpu-cooler';
  if (caseGpuPaths.has(path)) return 'case-gpu';
  if (psuGpuCpuPaths.has(path)) return 'psu-gpu-cpu';
  if (hubPaths.has(path)) return 'hub';
  if (legalPaths.has(path)) return 'legal';
  return 'other';
}

/** Metadatos por tipo de página. Google ignora changefreq/priority, pero otros rastreadores los usan. */
const META: Record<Kind, { changefreq: Changefreq; priority: number }> = {
  home: { changefreq: 'weekly', priority: 1.0 },
  hub: { changefreq: 'weekly', priority: 0.9 },
  'cpu-cooler': { changefreq: 'monthly', priority: 0.6 },
  'case-gpu': { changefreq: 'monthly', priority: 0.6 },
  'psu-gpu-cpu': { changefreq: 'monthly', priority: 0.5 },
  legal: { changefreq: 'monthly', priority: 0.2 },
  other: { changefreq: 'monthly', priority: 0.4 },
};

const buildDate = new Date();

export const sitemapOptions = {
  // `chunks` ya reparte por plantilla; `entryLimit` parte cada una si superase este tamaño
  // (límite de Google: 50.000 URLs / 50 MB por archivo).
  entryLimit: 10000,
  lastmod: buildDate,
  i18n: {
    defaultLocale: 'es',
    locales: { es: 'es-ES', en: 'en-US' },
  },
  serialize(item: SitemapItem): SitemapItem {
    const kind = classify(item.url);
    const meta = META[kind];
    item.changefreq = meta.changefreq;
    item.priority = kind !== 'home' && popularPaths.has(toBarePath(item.url)) ? 0.8 : meta.priority;
    item.lastmod = buildDate.toISOString();
    return item;
  },
  chunks: {
    'cpu-cooler': (item: SitemapItem) => (classify(item.url) === 'cpu-cooler' ? item : undefined),
    'case-gpu': (item: SitemapItem) => (classify(item.url) === 'case-gpu' ? item : undefined),
    'psu-gpu-cpu': (item: SitemapItem) => (classify(item.url) === 'psu-gpu-cpu' ? item : undefined),
  },
};
