<div align="center">

<img src="public/logoancho.webp" alt="LIDUNAX" width="420" />

# LIDUNAX · PC Clearance Lab

**Comprobador de compatibilidad física y eléctrica de componentes de PC**
¿Cabe la gráfica en la caja? ¿El disipador en la torre? ¿Aguanta la fuente?

[![Web en producción](https://img.shields.io/badge/web-lidunax.com-10b981?style=for-the-badge)](https://www.lidunax.com)

![Astro](https://img.shields.io/badge/Astro-BC52EE?logo=astro&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white)

</div>

---

## 📌 Qué es

Montar un PC y descubrir que la gráfica no cabe en la caja es un problema muy común.
**LIDUNAX** lo evita: eliges tus componentes y la web calcula en milímetros y vatios si
todo encaja, avisa de los márgenes críticos y propone alternativas compatibles.

Es un proyecto completo de principio a fin, que incluye:
recogida de datos (scraping) → base de datos de hardware → motor de cálculo → interfaz
interactiva → SEO a escala → monetización con afiliación.

> 🇬🇧 **English summary:** LIDUNAX is a bilingual (ES/EN) web app that checks the physical
> and electrical compatibility of PC parts (GPU vs case, CPU cooler vs case, PSU vs full build).
> It is built with Astro + React, uses a self-scraped hardware dataset, and statically
> generates thousands of programmatic SEO comparison pages.

## ✨ Funcionalidades

| Módulo | Qué resuelve |
|---|---|
| **01 · GPU ↔ Caja** | Holgura frontal y lateral, descontando el grosor de los ventiladores o del radiador AIO frontal. Semáforo verde, amarillo o rojo con avisos explicados. |
| **02 · CPU ↔ Refrigeración** | Altura del disipador frente a la caja y capacidad térmica frente al TDP del procesador. |
| **03 · Fuente (PSU)** | Consumo estimado de CPU + GPU + sistema, con un 25 % de margen, redondeado a los escalones comerciales de PSU. |
| **04 · PC completo** | Asistente que valida la build entera (potencia, socket, dimensiones) y sugiere soluciones concretas. |
| **Comparativas pSEO** | Páginas estáticas del tipo `caja-vs-gpu`, `cpu-vs-disipador` y `psu-vs-gpu-vs-cpu`, cada una con su contenido, schema.org y enlazado interno. |

## 🏗️ Arquitectura

```mermaid
flowchart LR
    A[Tiendas online] -->|Playwright / BeautifulSoup| B[scripts/ Python]
    B --> C[(src/data/*.json<br/>~30k componentes)]
    C --> D[Motor de cálculo<br/>clearanceEngine.ts · buildAnalysis.js]
    D --> E[Islas React<br/>buscadores y analizador]
    C --> F[Plantillas pSEO Astro<br/>getStaticPaths]
    E --> G[Sitio estático ES/EN<br/>lidunax.com]
    F --> G
    G --> H[Sitemap · hreflang · JSON-LD]
```

**Decisiones técnicas destacadas**

- **Astro con islas de React.** Las páginas se generan en HTML estático, que es rápido e indexable. Solo los buscadores y el analizador se hidratan como componentes React.
- **Lógica pura y desacoplada de la UI.** `clearanceEngine.ts` y `buildAnalysis.js` no dependen de React. El analizador los llama dentro de `useMemo` para no recalcular en cada render.
- **Estado global ligero** con `nanostores`, compartido entre las islas del constructor de PC.
- **SEO programático controlado.** `src/config/pseo.ts` centraliza los límites de generación. Las plantillas y el módulo de enlazado interno leen de ese mismo sitio, así nunca se enlaza una URL que no exista en el build (sin 404 internos).
- **i18n nativo de Astro** (español por defecto sin prefijo, inglés en `/en`), con `hreflang` y canonical coherentes.
- **Datos estructurados** `TechArticle` y `BreadcrumbList` generados por página (`src/utils/seo.ts`).

## 📊 Datos

Dataset propio, recopilado con los scripts de `scripts/`:

| Categoría | Registros |
|---|---:|
| GPUs | 6.636 |
| Cajas | 6.626 |
| RAM | 13.553 |
| Placas base | 4.973 |
| Almacenamiento | 6.461 |
| Fuentes | 3.438 |
| Refrigeración | 2.851 |
| CPUs | 1.413 |

## 📁 Estructura del proyecto

```text
.
├── public/                 # Imágenes, fuentes, robots.txt, llms.txt
├── scripts/                # Scrapers en Python (recogida de URLs y fichas técnicas)
├── src/
│   ├── components/         # Islas React (.jsx/.tsx) y componentes Astro
│   ├── config/             # Límites pSEO, sitemap y tiendas de afiliación
│   ├── data/               # Base de datos de hardware en JSON
│   ├── i18n/               # Traducciones es/en y utilidades
│   ├── pages/[...lang]/    # Rutas bilingües y plantillas pSEO dinámicas
│   ├── store/              # Estado global (nanostores)
│   ├── types/              # Tipos TypeScript del dominio
│   └── utils/              # Motor de compatibilidad, SEO y enlazado interno
├── astro.config.mjs
└── tailwind.config.mjs
```

## 🚀 Ejecutar en local

Requisitos: **Node.js ≥ 22.12**

```bash
git clone https://github.com/unaayy/pc-clearence-lab.git
cd pc-clearence-lab
npm install
npm run dev        # http://localhost:4321
npm run build      # genera el sitio estático en dist/
```

Scripts de datos (opcional):

```bash
pip install -r scripts/requirements.txt
playwright install chromium
python scripts/url_collector.py    # se ejecuta desde la raíz del proyecto
python scripts/batch_scraper.py
```

## 🛣️ Próximos pasos

- Completar las medidas que faltan en el dataset (algunas cajas no tienen la longitud máxima de GPU).
- Tests unitarios del motor de compatibilidad.
- Comparador de precios en tiempo real entre tiendas.

## 👤 Autor

**Unai** · [GitHub @unaayy](https://github.com/unaayy)

Proyecto personal diseñado, desarrollado y desplegado de principio a fin.
