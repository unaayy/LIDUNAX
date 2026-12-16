// Búsqueda de piezas para los autocompletados de las herramientas.
//
// El dataset trae la misma pieza repetida muchas veces (p. ej. una caja
// aparece hasta 17 veces), así que sin deduplicar el desplegable mostraba
// la misma opción una y otra vez y escondía alternativas reales.
// Se conserva la primera aparición: las fichas curadas con datos
// verificados están al principio de cada dataset.
//
// Clave: marca + modelo (+ vatios en fuentes, donde el mismo modelo se
// vende en varias potencias y son piezas distintas para el veredicto).
// En GPU la "marca" es el chipset, así que dos gráficas con el mismo
// nombre comercial y distinto chipset no se fusionan.
//
// Orden: coincidencia exacta/prefijo primero y, a igualdad, fichas con
// más datos verificados (las que pueden dar veredicto) antes que las
// que acabarían en «sin datos verificados».

export const normalizeSearch = (s) =>
  String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

const SPEC_FIELDS = [
  'maxGpuLengthMM',
  'maxCoolerHeightMM',
  'lengthMM',
  'tdp',
  'heightMM',
  'radiatorSizeMM',
  'socket',
  'wattage',
];

const specScore = (it) =>
  SPEC_FIELDS.reduce((n, f) => n + (it?.[f] != null && it[f] !== '' ? 1 : 0), 0);

const itemKey = (it) =>
  `${normalizeSearch(it?.brand)}|${normalizeSearch(it?.model)}|${it?.wattage ?? ''}`;

export function dedupeItems(items = []) {
  const seen = new Set();
  const out = [];
  for (const it of Array.isArray(items) ? items : []) {
    if (!it) continue;
    const key = itemKey(it);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(it);
  }
  return out;
}

export function searchItems(items = [], query = '', limit = 40) {
  const unique = dedupeItems(items);
  const tokens = normalizeSearch(query).split(/\s+/).filter(Boolean);
  if (!tokens.length) return unique.slice(0, limit);
  const phrase = tokens.join(' ');
  return unique
    .map((it, index) => {
      const hay = normalizeSearch(`${it.brand || ''} ${it.model || ''}`).trim();
      if (!tokens.every((t) => hay.includes(t))) return null;
      let rank = 3;
      if (hay === phrase) rank = 0;
      else if (hay.startsWith(phrase)) rank = 1;
      else if (tokens.every((t) => hay.split(/\s+/).some((w) => w.startsWith(t)))) rank = 2;
      return { it, index, rank, score: specScore(it) };
    })
    .filter(Boolean)
    .sort((a, b) => a.rank - b.rank || b.score - a.score || a.index - b.index)
    .slice(0, limit)
    .map(({ it }) => it);
}

// Nombre visible sin marca duplicada: en cajas/fuentes el modelo ya trae
// la marca («Corsair» + «Corsair 4000D Airflow» se veía dos veces en el
// desplegable y en el input al elegir). En GPU la «marca» es el chipset
// («GeForce RTX 5070 Ti» + «MSI SHADOW 3X OC») y se conserva: es el dato
// que distingue dos gráficas con el mismo nombre comercial.
export function displayParts(it) {
  const brand = String(it?.brand || '').trim();
  const model = String(it?.model || '').trim();
  const generic = /gen[ée]r/i.test(brand);
  if (!brand || generic) return { brand: '', model };
  const nb = normalizeSearch(brand);
  const nm = normalizeSearch(model);
  if (nm === nb) return { brand, model: '' };
  if (nm.startsWith(`${nb} `)) {
    const words = brand.split(/\s+/).length;
    return { brand, model: model.split(/\s+/).slice(words).join(' ') };
  }
  return { brand, model };
}

export function displayName(it) {
  const { brand, model } = displayParts(it);
  return `${brand} ${model}`.trim();
}
