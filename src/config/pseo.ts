/**
 * Configuración compartida de las plantillas pSEO.
 *
 * Los límites se usan tanto en `getStaticPaths()` de cada plantilla como en el
 * módulo de enlazado interno, de forma que NUNCA se enlace a una URL que no
 * se genera en el build (evita 404 internos y pérdida de autoridad).
 */

export const PSEO_LIMITS = {
  // OJO: Cloudflare Pages admite 20.000 archivos por despliegue. Con
  // slugs desambiguados el total superaba el límite (20.654) y el build
  // de producción fallaba; cpus 100->95 deja ~19.800 archivos.
  cpuCooler: { cpus: 65, coolers: 100 },
  caseGpu: { cases: 117, gpus: 40 },
  psuGpuCpu: { psus: 10, gpus: 10, cpus: 10 },
} as const;

/**
 * Combinaciones con mayor demanda de búsqueda (slugs de los JSON de /src/data).
 * Se resuelven en `utils/popularCombos.ts`; las que no existan en los datos
 * o cuyo slug sea ambiguo se descartan automáticamente.
 */
export const POPULAR = {
  // Refrigeración × CPU (matriz completa)
  coolers: ['thermalright-peerless-assassin-120-se', 'arctic-liquid-freezer-iii-360'],
  cpus: ['amd-ryzen-7-9800x3d', 'amd-ryzen-7-7800x3d', 'amd-ryzen-7-5800x3d'],

  // Caja + GPU (pares curados)
  caseGpu: [
    ['nzxt-h5-flow-2024', 'asus-rog-astral-oc'],
    ['corsair-4000d-airflow', 'msi-shadow-3x-oc'],
    ['lian-li-o11d-evo-rgb', 'gigabyte-aorus-master'],
    ['fractal-design-north', 'nvidia-founders-edition'],
    ['lian-li-lancool-216-rgb', 'msi-ventus-3x-oc'],
    ['hyte-y70', 'asus-rog-astral-oc'],
  ],

  // Fuente + GPU + CPU (tríos curados)
  psuGpuCpu: [
    ['corsair-rm1000e-2023', 'asus-rog-astral-oc', 'amd-ryzen-7-9800x3d'],
    ['corsair-rm850e-2025', 'msi-shadow-3x-oc', 'amd-ryzen-7-7800x3d'],
    ['msi-mag-a750gl-pcie5', 'msi-geforce-rtx-3060-ventus-2x-12g', 'amd-ryzen-7-7800x3d'],
    ['corsair-rm850x-2024', 'gigabyte-windforce-oc-sff', 'amd-ryzen-7-9800x3d'],
  ],
} as const;

/**
 * Primeros `limit` elementos del dataset sin slugs repetidos.
 * El dataset trae duplicados exactos (misma caja/disipador dos veces) que
 * generaban rutas repetidas y desperdiciaban huecos del rango pSEO;
 * con esto cada slug genera una única página por plantilla.
 */
export function uniqueBySlug<T extends { slug: string }>(list: T[], limit: number): T[] {
  const seen = new Set<string>();
  const out: T[] = [];
  for (const item of list.slice(0, limit)) {
    if (seen.has(item.slug)) continue;
    seen.add(item.slug);
    out.push(item);
  }
  return out;
}
