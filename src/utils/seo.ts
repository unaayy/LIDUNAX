/**
 * Utilidades SEO para las plantillas pSEO: nombres normalizados, title/description
 * orientados a intención de búsqueda y generadores de JSON-LD (Schema.org).
 */

export const SITE_URL = 'https://www.lidunax.com';
export const SITE_NAME = 'LIDUNAX';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/logo2.png`; // /public/logo2.png (no existe logo2.webp)

export type Lang = 'es' | 'en';
export type HwKind = 'cpu' | 'cooler' | 'gpu' | 'psu' | 'case';

interface HwItem {
  brand?: string | null;
  model?: string | null;
}

/**
 * Nombre comercial limpio. En los datasets `brand` puede estar vacío, truncado
 * ("Lian" para "Lian Li") o ser el chipset (GPU: "GeForce RTX 5070 Ti"),
 * por lo que evitamos duplicados tipo "GeForce RTX 5070 Ti MSI GeForce RTX 5070 Ti ...".
 */
export function hwName(item: HwItem, kind: HwKind): string {
  const brand = (item.brand || '').trim();
  const model = (item.model || '').trim();
  if (!brand) return model;
  if (!model) return brand;
  if (model.toLowerCase().includes(brand.toLowerCase())) return model;
  // GPU: "Asus PRIME" + chipset "GeForce RTX 5060 Ti" -> "Asus PRIME GeForce RTX 5060 Ti"
  if (kind === 'gpu') return `${model} ${brand}`;
  return `${brand} ${model}`;
}

/** Versión corta para anchor texts ("Ryzen 7 9800X3D" en vez de "AMD Ryzen 7 9800X3D"). */
export function shortName(name: string): string {
  return name.replace(/^(AMD|Intel)\s+/i, '').trim();
}

export type TemplateKind = 'cpuCooler' | 'caseGpu' | 'psuGpuCpu';

interface MetaNames {
  cpu?: string;
  cooler?: string;
  gpu?: string;
  case?: string;
  psu?: string;
  /** Margen exacto del veredicto (mm en caja+GPU, W en disipador/fuente). Null = sin datos verificados. */
  margin?: number | null;
  /** Demanda recomendada en W (solo fuente+GPU+CPU, método Lidunax). */
  demand?: number | null;
}

/** Title + description por plantilla, orientados a la intención de búsqueda.
 * Con veredicto verificado, el title lleva la respuesta y el margen exacto
 * (CTR en GSC: quien busca «¿cabe X en Y?» ve el resultado antes de entrar);
 * sin datos verificados se mantiene el title genérico (página noindex). */
export function buildMeta(kind: TemplateKind, lang: Lang, n: MetaNames) {
  const en = lang === 'en';
  const m = n.margin ?? null;
  const signed = (v: number, unit: string) => `${v >= 0 ? '+' : ''}${v} ${unit}`;

  if (kind === 'cpuCooler') {
    if (m == null) {
      return en
        ? {
            title: `Is the ${n.cooler} enough for the ${n.cpu}? | Temps & Throttling Test`,
            description: `Temperature check for the ${n.cpu} with the ${n.cooler}. We analyze thermal throttling, thermal headroom and socket compatibility.`,
          }
        : {
            title: `¿Es suficiente el ${n.cooler} para el ${n.cpu}? | Test y Grados`,
            description: `Comprobación de temperaturas para ${n.cpu} con ${n.cooler}. Analizamos si hay thermal throttling, margen térmico y compatibilidad de socket.`,
          };
    }
    const ok = m >= 20, tight = m >= -15 && m < 20; // mismos umbrales que la plantilla
    return en
      ? {
          title: `Is the ${n.cooler} enough for the ${n.cpu}? ${ok ? `Yes, est. headroom ${signed(m, 'W')}` : tight ? `Tight, est. headroom ${signed(m, 'W')}` : `No, short by ${Math.abs(m)} W (est.)`} | Lidunax`,
          description: `${n.cpu} TDP vs ${n.cooler} estimated dissipation capacity: headroom ${signed(m, 'W')}. Socket compatibility, throttling risk and coolers that do handle this CPU before you buy.`,
        }
      : {
          title: `¿Aguanta el ${n.cooler} al ${n.cpu}? ${ok ? `Sí, margen estimado ${signed(m, 'W')}` : tight ? `Justo, margen estimado ${signed(m, 'W')}` : `No, faltan ${Math.abs(m)} W (estimado)`} | Lidunax`,
          description: `TDP del ${n.cpu} frente a la capacidad de disipación estimada del ${n.cooler}: margen ${signed(m, 'W')}. Compatibilidad de socket, riesgo de throttling y disipadores que sí aguantan esta CPU antes de comprar.`,
        };
  }

  if (kind === 'caseGpu') {
    if (m == null) {
      return en
        ? {
            title: `Does the ${n.gpu} fit in the ${n.case} case? | Exact Measurements`,
            description: `Volumetric clearance check for the ${n.gpu} in the ${n.case}. Margin in millimeters for radiators, cables and airflow.`,
          }
        : {
            title: `¿Cabe la ${n.gpu} en la caja ${n.case}? | Medidas exactas`,
            description: `Comprobación de holgura volumétrica de ${n.gpu} en ${n.case}. Margen en milímetros para radiadores, cables y flujo de aire.`,
          };
    }
    const ok = m > 15, tight = m >= 0 && m <= 15;
    return en
      ? {
          title: `Does the ${n.gpu} fit in the ${n.case}? ${ok ? `Yes, ${signed(m, 'mm')} clearance` : tight ? `Tight fit, only ${signed(m, 'mm')}` : `No, ${Math.abs(m)} mm too long`} | Lidunax`,
          description: `Exact clearance of the ${n.gpu} in the ${n.case}: ${signed(m, 'mm')} margin with verified manufacturer measurements. ${ok ? 'Room for cables and airflow; check the price before you buy.' : 'See cases and GPUs that do fit before you buy.'}`,
        }
      : {
          title: `¿Cabe la ${n.gpu} en la ${n.case}? ${ok ? `Sí, margen ${signed(m, 'mm')}` : tight ? `Ajustado, solo ${signed(m, 'mm')}` : `No, sobran ${Math.abs(m)} mm`} | Lidunax`,
          description: `Holgura exacta de la ${n.gpu} en la caja ${n.case}: margen ${signed(m, 'mm')} con medidas verificadas del fabricante. ${ok ? 'Espacio para cables y flujo de aire; consulta el precio antes de comprar.' : 'Mira cajas y gráficas que sí encajan antes de comprar.'}`,
        };
  }

  if (m == null || n.demand == null) {
    return en
      ? {
          title: `Is the ${n.psu} enough for ${n.cpu} + ${n.gpu}? | Real Power Draw`,
          description: `Power supply analysis for the ${n.cpu} and ${n.gpu} with the ${n.psu}. Power headroom, peak draw in watts and connectors.`,
        }
      : {
          title: `¿Suficiente con ${n.psu} para ${n.cpu} + ${n.gpu}? | Consumo real`,
          description: `Análisis de suministro eléctrico para ${n.cpu} y ${n.gpu} con ${n.psu}. Margen de potencia, consumo pico en vatios y conectores.`,
        };
  }
  const ok = m >= 100, tight = m >= 0 && m < 100;
  return en
    ? {
        title: `Is the ${n.psu} enough for ${n.cpu} + ${n.gpu}? ${ok ? `Yes, ${signed(m, 'W')} headroom` : tight ? `At the limit, ${signed(m, 'W')}` : `No, short by ${Math.abs(m)} W`} | Lidunax`,
        description: `Recommended demand ${n.demand} W (Lidunax method) for ${n.cpu} + ${n.gpu} vs the ${n.psu}: headroom ${signed(m, 'W')}. ${ok ? 'Check the price before you buy.' : 'See power supplies that do handle this build before you buy.'}`,
      }
    : {
        title: `¿Suficiente la ${n.psu} para ${n.cpu} + ${n.gpu}? ${ok ? `Sí, margen ${signed(m, 'W')}` : tight ? `Al límite, ${signed(m, 'W')}` : `No, faltan ${Math.abs(m)} W`} | Lidunax`,
        description: `Demanda recomendada de ${n.demand} W (método Lidunax) para ${n.cpu} + ${n.gpu} frente a la ${n.psu}: margen ${signed(m, 'W')}. ${ok ? 'Consulta el precio antes de comprar.' : 'Mira fuentes que sí aguantan esta combinación antes de comprar.'}`,
      };
}

interface TechArticleInput {
  lang: Lang;
  url: string;
  title: string;
  description: string;
  /** Hardware analizado: se declara como `about` (Product) del artículo. */
  products: { name: string; category: string }[];
  /** Cuerpo resumido del análisis (opcional, mejora la comprensión del contenido). */
  abstract?: string;
}

/** Schema.org TechArticle con los componentes analizados como `about: Product`. */
export function buildTechArticleSchema(input: TechArticleInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    '@id': `${input.url}#article`,
    headline: input.title,
    name: input.title,
    description: input.description,
    ...(input.abstract ? { abstract: input.abstract } : {}),
    url: input.url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': input.url },
    inLanguage: input.lang === 'en' ? 'en-US' : 'es-ES',
    image: DEFAULT_OG_IMAGE,
    proficiencyLevel: 'Beginner',
    dateModified: new Date().toISOString().split('T')[0],
    about: input.products.map((p) => ({
      '@type': 'Product',
      name: p.name,
      category: p.category,
    })),
    author: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
      logo: { '@type': 'ImageObject', url: DEFAULT_OG_IMAGE },
    },
  };
}

interface BreadcrumbInput {
  lang: Lang;
  url: string;
  currentName: string;
  /** Categoría intermedia (buscador de la plantilla). */
  section: { name: string; path: string };
}

export function buildBreadcrumbSchema({ lang, url, currentName, section }: BreadcrumbInput) {
  const prefix = lang === 'en' ? '/en' : '';
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: lang === 'en' ? 'Home' : 'Inicio', item: `${SITE_URL}${prefix}/` },
      { '@type': 'ListItem', position: 2, name: section.name, item: `${SITE_URL}${prefix}${section.path}` },
      { '@type': 'ListItem', position: 3, name: currentName, item: url },
    ],
  };
}
