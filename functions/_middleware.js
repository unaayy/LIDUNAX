// Host canónico único: www.lidunax.com (coincide con canonical, hreflang,
// sitemap y robots.txt). El apex y el subdominio de producción de Pages
// servían el sitio completo con 200, dividiendo impresiones/indexación
// entre hosts en Search Console. _redirects no soporta reglas por host
// en Cloudflare Pages, así que la redirección vive aquí.
// /ads.txt se excluye: los rastreadores publicitarios lo piden en el apex.
const ALIASES = new Set(['lidunax.com', 'lidunax.pages.dev']);

// Slugs GPU ambiguos antiguos: el mismo slug servía gráficas distintas
// (la última del rango ganaba en caja+GPU; en fuente+GPU+CPU ganaba la
// última del top-10). Ahora cada gráfica lleva su chipset en el slug y
// las URL antiguas redirigen 301 a la gráfica que servían en vivo.
const LEGACY_GPU_SLUGS = [
  // fuente+GPU+CPU (tres piezas) antes que caja+GPU (dos piezas)
  [/^(\/(?:en\/)?[^/]+-vs-)gigabyte-gaming-oc(-vs-[^/]+\/?)$/, '$1gigabyte-gaming-oc-rx-7600-xt$2'],
  [/^(\/(?:en\/)?[^/]+-vs-)sapphire-pulse(-vs-[^/]+\/?)$/, '$1sapphire-pulse-rx-9070-xt$2'],
  // caja+GPU
  [/^(\/(?:en\/)?[^/]+-vs-)gigabyte-gaming-oc(\/?)$/, '$1gigabyte-gaming-oc-rx-9060-xt$2'],
  [/^(\/(?:en\/)?[^/]+-vs-)sapphire-pulse(\/?)$/, '$1sapphire-pulse-rx-9070-xt$2'],
  [/^(\/(?:en\/)?[^/]+-vs-)asus-prime-oc(\/?)$/, '$1asus-prime-oc-rtx-5070$2'],
  [/^(\/(?:en\/)?[^/]+-vs-)gigabyte-windforce-oc(\/?)$/, '$1gigabyte-windforce-oc-rtx-4070-super$2'],
  [/^(\/(?:en\/)?[^/]+-vs-)asus-tuf-gaming-oc(\/?)$/, '$1asus-tuf-gaming-oc-rtx-5070-ti$2'],
];

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (ALIASES.has(url.hostname) && url.pathname !== '/ads.txt') {
    url.hostname = 'www.lidunax.com';
    url.protocol = 'https:';
    return Response.redirect(url.toString(), 301);
  }
  for (const [pattern, replacement] of LEGACY_GPU_SLUGS) {
    if (pattern.test(url.pathname)) {
      url.pathname = url.pathname.replace(pattern, replacement);
      return Response.redirect(url.toString(), 301);
    }
  }
  return context.next();
}
