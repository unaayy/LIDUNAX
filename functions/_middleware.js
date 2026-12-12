// Host canónico único: www.lidunax.com (coincide con canonical, hreflang,
// sitemap y robots.txt). El apex y el subdominio de producción de Pages
// servían el sitio completo con 200, dividiendo impresiones/indexación
// entre hosts en Search Console. _redirects no soporta reglas por host
// en Cloudflare Pages, así que la redirección vive aquí.
// /ads.txt se excluye: los rastreadores publicitarios lo piden en el apex.
const ALIASES = new Set(['lidunax.com', 'lidunax.pages.dev']);

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (ALIASES.has(url.hostname) && url.pathname !== '/ads.txt') {
    url.hostname = 'www.lidunax.com';
    url.protocol = 'https:';
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
