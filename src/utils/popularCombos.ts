import cpusData from '../data/cpus.json';
import coolersData from '../data/coolers.json';
import gpusData from '../data/gpus.json';
import casesData from '../data/cases.json';
import psusData from '../data/psus.json';
import { PSEO_LIMITS, POPULAR } from '../config/pseo';
import { hwName, shortName, type Lang } from './seo';

interface Item {
  slug: string;
  brand?: string | null;
  model?: string | null;
}

export interface ComboLink {
  href: string;
  /** Anchor text optimizado (descriptivo, con las dos/tres entidades). */
  anchor: string;
  /** Texto del atributo title. */
  title: string;
}

export interface ComboGroup {
  id: 'cooler-cpu' | 'case-gpu' | 'psu-gpu-cpu';
  heading: string;
  intro: string;
  links: ComboLink[];
}

/**
 * Busca un slug SOLO dentro del tramo que `getStaticPaths` genera.
 * Si el slug está repetido para productos distintos (ambiguo), se descarta
 * para no enlazar a una página con contenido impredecible.
 */
function resolve(list: Item[], limit: number, slug: string): Item | undefined {
  const matches = list.slice(0, limit).filter((i) => i.slug === slug);
  if (matches.length === 0) return undefined;
  const first = matches[0];
  const ambiguous = matches.some((m) => m.model !== first.model || m.brand !== first.brand);
  if (ambiguous) {
    console.warn(`[popularCombos] slug ambiguo descartado: ${slug}`);
    return undefined;
  }
  return first;
}

export function getPopularGroups(lang: Lang, currentPath: string): ComboGroup[] {
  const en = lang === 'en';
  const prefix = en ? '/en' : '';
  const normalize = (p: string) => p.replace(/\/+$/, '');
  const current = normalize(currentPath);
  const keep = (l: ComboLink) => normalize(l.href) !== current;

  const L = PSEO_LIMITS;

  // 1. Refrigeración × CPU
  const coolerCpuLinks: ComboLink[] = [];
  for (const cpuSlug of POPULAR.cpus) {
    const cpu = resolve(cpusData as Item[], L.cpuCooler.cpus, cpuSlug);
    if (!cpu) continue;
    for (const coolerSlug of POPULAR.coolers) {
      const cooler = resolve(coolersData as Item[], L.cpuCooler.coolers, coolerSlug);
      if (!cooler) continue;
      const cpuName = hwName(cpu, 'cpu');
      const coolerName = hwName(cooler, 'cooler');
      coolerCpuLinks.push({
        href: `${prefix}/${cpu.slug}-vs-${cooler.slug}`,
        anchor: en
          ? `${coolerName} with ${shortName(cpuName)}: temps & throttling`
          : `${coolerName} con ${shortName(cpuName)}: temperaturas y throttling`,
        title: en
          ? `Is the ${coolerName} enough for the ${cpuName}?`
          : `¿Es suficiente el ${coolerName} para el ${cpuName}?`,
      });
    }
  }

  // 2. Caja + GPU
  const caseGpuLinks: ComboLink[] = [];
  for (const [caseSlug, gpuSlug] of POPULAR.caseGpu) {
    const pcCase = resolve(casesData as Item[], L.caseGpu.cases, caseSlug);
    const gpu = resolve(gpusData as Item[], L.caseGpu.gpus, gpuSlug);
    if (!pcCase || !gpu) continue;
    const caseName = hwName(pcCase, 'case');
    const gpuName = hwName(gpu, 'gpu');
    caseGpuLinks.push({
      href: `${prefix}/${pcCase.slug}-vs-${gpu.slug}`,
      anchor: en
        ? `${gpuName} in ${caseName}: exact clearance`
        : `${gpuName} en ${caseName}: medidas y holgura`,
      title: en
        ? `Does the ${gpuName} fit in the ${caseName} case?`
        : `¿Cabe la ${gpuName} en la caja ${caseName}?`,
    });
  }

  // 3. Fuente + GPU + CPU
  const psuLinks: ComboLink[] = [];
  for (const [psuSlug, gpuSlug, cpuSlug] of POPULAR.psuGpuCpu) {
    const psu = resolve(psusData as Item[], L.psuGpuCpu.psus, psuSlug);
    const gpu = resolve(gpusData as Item[], L.psuGpuCpu.gpus, gpuSlug);
    const cpu = resolve(cpusData as Item[], L.psuGpuCpu.cpus, cpuSlug);
    if (!psu || !gpu || !cpu) continue;
    const psuName = hwName(psu, 'psu');
    const gpuName = hwName(gpu, 'gpu');
    const cpuName = hwName(cpu, 'cpu');
    psuLinks.push({
      href: `${prefix}/${psu.slug}-vs-${gpu.slug}-vs-${cpu.slug}`,
      anchor: en
        ? `${psuName} for ${shortName(cpuName)} + ${gpuName}: real power draw`
        : `${psuName} para ${shortName(cpuName)} + ${gpuName}: consumo real`,
      title: en
        ? `Is the ${psuName} enough for ${cpuName} + ${gpuName}?`
        : `¿Suficiente con ${psuName} para ${cpuName} + ${gpuName}?`,
    });
  }

  const groups: ComboGroup[] = [
    {
      id: 'cooler-cpu',
      heading: en ? 'CPU coolers for top Ryzen X3D processors' : 'Disipadores para los Ryzen X3D más populares',
      intro: en
        ? 'Check the real thermal margin of the most searched coolers with the best gaming CPUs.'
        : 'Comprueba el margen térmico real de los disipadores más buscados con las mejores CPU para gaming.',
      links: coolerCpuLinks.filter(keep),
    },
    {
      id: 'case-gpu',
      heading: en ? 'Will the GPU fit? Popular case + graphics card pairs' : '¿Cabe la gráfica? Cajas y GPU más consultadas',
      intro: en
        ? 'Exact clearance in millimeters for high-end graphics cards in the most popular cases.'
        : 'Holgura exacta en milímetros de las gráficas de gama alta en las cajas más populares.',
      links: caseGpuLinks.filter(keep),
    },
    {
      id: 'psu-gpu-cpu',
      heading: en ? 'Power supply for popular CPU + GPU builds' : 'Fuentes de alimentación para builds CPU + GPU populares',
      intro: en
        ? 'Peak power draw and headroom for the most searched PSU, CPU and GPU combinations.'
        : 'Consumo pico y margen de potencia de las combinaciones de fuente, CPU y GPU más buscadas.',
      links: psuLinks.filter(keep),
    },
  ];

  return groups.filter((g) => g.links.length > 0);
}
