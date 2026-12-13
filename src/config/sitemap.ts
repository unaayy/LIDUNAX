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
import { PSEO_LIMITS, uniqueBySlug } from './pseo';
import { getPopularGroups } from '../utils/popularCombos';

type Changefreq = 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';

interface SitemapItem {
  url: string;
  lastmod?: string;
  changefreq?: Changefreq;
  priority?: number;
  [key: string]: unknown;
}

const L = PSEO_LIMITS;

// Mismos rangos (con uniqueBySlug) que getStaticPaths de cada plantilla
const cpus = uniqueBySlug(cpusData as any[], L.cpuCooler.cpus);
const coolers = uniqueBySlug(coolersData as any[], L.cpuCooler.coolers);
const cases = uniqueBySlug(casesData as any[], L.caseGpu.cases);
const gpus = uniqueBySlug(gpusData as any[], L.caseGpu.gpus);
const psus = uniqueBySlug(psusData as any[], L.psuGpuCpu.psus);
const psuGpus = uniqueBySlug(gpusData as any[], L.psuGpuCpu.gpus);
const psuCpus = uniqueBySlug(cpusData as any[], L.psuGpuCpu.cpus);

// Conjuntos de rutas (sin prefijo de idioma ni barras) generadas por cada plantilla,
// y subconjunto SIN veredicto verificado (mismos criterios hasData de las plantillas):
// esas páginas llevan noindex,follow y quedan fuera del sitemap hasta poblar su dato,
// para concentrar el rastreo en combinaciones con veredicto real.
const cpuCoolerPaths = new Set<string>();
const noDataPaths = new Set<string>();
for (const cpu of cpus)
  for (const cooler of coolers) {
    const path = `${cpu.slug}-vs-${cooler.slug}`;
    cpuCoolerPaths.add(path);
    const size = cooler.type === 'AIO' || cooler.isLiquid ? cooler.radiatorSizeMM : cooler.heightMM;
    if (cpu.tdp == null || size == null) noDataPaths.add(path);
  }

const caseGpuPaths = new Set<string>();
for (const c of cases)
  for (const g of gpus) {
    const path = `${c.slug}-vs-${g.slug}`;
    caseGpuPaths.add(path);
    if ((c.maxGpuLengthMM ?? c.maxGpuLength) == null || g.lengthMM == null) noDataPaths.add(path);
  }

const psuGpuCpuPaths = new Set<string>();
for (const p of psus)
  for (const g of psuGpus)
    for (const c of psuCpus) {
      const path = `${p.slug}-vs-${g.slug}-vs-${c.slug}`;
      psuGpuCpuPaths.add(path);
      if (g.tdp == null || c.tdp == null || p.wattage == null) noDataPaths.add(path);
    }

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
  // Fuera del sitemap las combinaciones sin veredicto verificado (noindex en la página)
  filter: (page: string) => !noDataPaths.has(toBarePath(page)),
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
