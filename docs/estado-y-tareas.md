# Lidunax — estado y tareas para IAs de refuerzo (2026-12-13)

Punto limpio: sin cambios a medias. Todo lo terminado está en `main` y desplegado
en Cloudflare Pages (proyecto `lidunax`, www.lidunax.com canónico; apex y
pages.dev redirigen 301 a www salvo `/ads.txt`).

## Reglas que no se rompen
- Nunca inventar medidas, TDP, precios ni ventas. Sin dato verificado de
  fabricante no hay veredicto: la página muestra «SIN DATOS VERIFICADOS»,
  lleva `noindex, follow` y queda fuera del sitemap automáticamente
  (criterios `hasData` en las 3 plantillas pSEO y en `src/config/sitemap.ts`).
  Al poblar el dato en `src/data/*.json`, la página entra sola en índice/sitemap.
- Fuentes de cada dato poblado: `docs/data-sources.md` (añadir tramo con fecha).
- Cloudflare Pages admite 20.000 archivos/despliegue. Hoy ~19.800: antes de
  ampliar rangos en `src/config/pseo.ts`, contar páginas ×2 idiomas.
- Slugs GPU desambiguados con chipset (2026-12-13); las URL antiguas
  redirigen 301 en `functions/_middleware.js`. No reutilizar slugs ambiguos.
- Afiliación Amazon con tag y divulgación visible; CTA honesto según veredicto.
  Nada de spam, enlaces comprados ni afirmaciones sin fuente.

## Estado medido
- GSC (última lectura 2026-12-12): 28 días, 2 clics, 45 impresiones,
  posición media 14; indexadas 2.139 / sin indexar 21.946 (07/12).
  Casi todo el tráfico histórico es contenido antiguo del dominio.
- Cobertura en rangos pSEO generados: cajas 31/32 únicas con medida GPU,
  GPU 40/40 con TDP (39/39 únicas con longitud), disipadores 72/83 únicos
  con tamaño, CPU 92/92 únicas con TDP y socket. Combinaciones sin veredicto:
  1.051 ES (1.012 CPU+disipador, 39 caja+GPU, 0 fuente) — fuera de sitemap
  y noindex desde 2026-12-13.
- Cloudflare Web Analytics activo a nivel de zona. Clics de afiliación
  instrumentados (`affiliate_click` por placement) a la espera de analítica
  con gtag/dataLayer para explotarlos.

## Bloqueos conocidos
- El token fine-grained de subida automática sigue devolviendo 403 sin
  escritura efectiva sobre el repo; mientras tanto cada subida pide
  aprobación manual. Arreglo: token con Repository access = solo este repo
  y Contents = Read and write, y reconectar.
- Sesiones que caducan: Search Console y TikTok @_lidunax_ (perfil de
  navegador «Lidunax»). Instagram @lidunax va por conector. Ignorar
  @lidunax_es; no usar cuentas personales para Lidunax.

## Tareas acotadas (repartibles sin pisarse)
1. Datos: poblar los 11 disipadores sin tamaño del rango generado
   (Aqua Elite V3, Frozen Notte ARGB, Liquid Freezer III Pro, Galahad II
   Trinity/LCD SL INF, Aqua Elite ARGB V4, MAG Coreliquid A13, Tryx Panorama
   SE/2025, Intel E97379-001, Kraken Elite RGB 2025) solo con fuente por
   variante; cada uno desbloquea 92 páginas. Caja Lian Li A3-mATX solo si se
   verifica una medida conservadora (su GPU máx. depende de la fuente).
2. GSC: foto por sitemap/plantilla/idioma tras el cambio noindex/sitemap;
   vigilar impresiones de combinaciones con veredicto y consolidación en www.
3. Guías con intención real (qué GPU cabe en cajas populares, fuente por GPU,
   altura de disipador) enlazando a comprobaciones concretas, sin superar
   el límite de archivos.
4. Conversión: medir clics de afiliación por placement cuando haya analítica;
   mejorar CTA solo con fuente fiable de precio/stock.
5. Difusión: 2 vídeos/día (build rápida + error típico) a páginas concretas,
   animación continua legible y gancho en 1-2 s; menciones legítimas en
   comunidades PC, sin spam.

<!-- QA produccion obligatorio tras cada despliegue (2026-12-15): entrar en la web en vivo, comprobar estilos y assets 200, purgar cache Cloudflare. -->
