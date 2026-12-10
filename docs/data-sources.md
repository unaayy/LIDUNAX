# Fuentes de datos verificados del dataset

Medidas pobladas a mano desde especificaciones del fabricante (consultadas el
2026-12-10). El resto del dataset sigue con `null` donde no hay dato verificado:
las plantillas pSEO no publican veredicto sin medidas reales. Al añadir datos
nuevos, registra aquí la fuente. Los valores con decimales se redondean a la
baja (conservador para compatibilidad).

## Cajas (`src/data/cases.json`: maxGpuLengthMM / maxCoolerHeightMM)

| Slug | GPU máx. | Disipador máx. | Fuente |
| --- | ---: | ---: | --- |
| nzxt-h5-flow-2024 | 410 | 170 | https://nzxt.com/en-intl/products/h5-flow |
| corsair-4000d-airflow | 360 | 170 | https://www.corsair.com/de/en/explorer/diy-builder/cases/4000d-airflow-vs-4000d-rgb-airflow-vs-4000x-rgb-whats-the-difference/ |
| lian-li-o11d-evo-rgb | 455 (oficial 455.7) | 167 | https://www.newegg.com/lian-li-atx-micro-atx-mid-tower-steel-aluminum-tempered-glass-cases-black-o11dergbx/p/2AM-000Z-000C0?Item=9SIA4P0K523983 |
| fractal-design-north | 355 (con ventiladores frontales; 300 con radiador frontal 360) | 170 | https://support.fractal-design.com/support/solutions/articles/4000189455-north |
| lian-li-lancool-216-rgb | 392 | 180 (oficial 180.5) | https://www.bigw.com.au/product/lian-li-lancool-216-mesh-mid-tower-e-atx-case-tempered-glass-2x160mm-1x140mm-fans-black-pc-lan216x/p/9906975413 |
| hyte-y70 | 422 | 180 | https://hyte.com/store/y70/cs-hyte-y70tti-ww |

## GPU (`src/data/gpus.json`: tdp, por chipset + slug)

| Chipset + slug | TDP/TGP (W) | Fuente |
| --- | ---: | --- |
| GeForce RTX 5090 / asus-rog-astral-oc | 600 (límite por defecto del modelo OC; ASUS recomienda fuente de 1000 W) | https://rog.asus.com/me-ar/graphics-cards/graphics-cards/rog-astral/rog-astral-rtx5090-o32g-gaming/spec/ |
| GeForce RTX 5090 / nvidia-founders-edition | 575 | https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5090.html |
| GeForce RTX 5070 Ti / msi-shadow-3x-oc | 300 | https://www.msi.com/Graphics-Card/GeForce-RTX-5070-Ti-16G-SHADOW-3X-OC/Specification |
| GeForce RTX 5070 Ti / msi-ventus-3x-oc | 300 | https://storage-asset.msi.com/datasheet/vga/uk/GeForce-RTX-5070-Ti-16G-VENTUS-3X-OC.pdf |
| GeForce RTX 5070 / gigabyte-windforce-oc-sff | 250 (TGP de referencia RTX 5070) | https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5070-family/ |
| GeForce RTX 3060 12GB / msi-geforce-rtx-3060-ventus-2x-12g | 170 | https://www.msi.com/Graphics-Card/GeForce-RTX-3060-VENTUS-2X-12G-OC/Specification |

## Disipadores (`src/data/coolers.json`)

| Slug | Dato | Fuente |
| --- | --- | --- |
| thermalright-peerless-assassin-120-se | heightMM 155 | https://www.guru3d.com/story/thermalright-peerless-assassin-120-se-argb-dual-tower-cooler/ |
| arctic-liquid-freezer-iii-360 | isLiquid true, radiatorSizeMM 360 (radiador 398×120×38) | https://www.arctic.de/en/Liquid-Freezer-III-360/ACFRE00136A |

## CPU (`src/data/cpus.json`: socket)

| Slug | Socket | Fuente |
| --- | --- | --- |
| amd-ryzen-7-9800x3d | AM5 | https://www.amd.com/en/products/processors/desktops/ryzen/9000-series/amd-ryzen-7-9800x3d.html |
| amd-ryzen-7-7800x3d | AM5 | https://www.kitguru.net/components/cpu/leo-waldock/amd-ryzen-7-7800x3d-review-we-told-you-to-wait/4/ |
| amd-ryzen-7-5800x3d | AM4 | https://laptopjudge.com/ryzen-7-7800x3d-zen-3-vs-zen-4-gaming/ |
