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

## Tramo 2026-12-11

### Cajas (`maxGpuLengthMM` / `maxCoolerHeightMM`)

| Slug | GPU máx. | Disipador máx. | Fuente |
| --- | ---: | ---: | --- |
| montech-xr | 420 | 175 | https://www.conrad.com/en/p/montech-xr-tempered-glass-midi-tower-pc-casing-white-3339239.html?insert=62 |
| phanteks-xt-pro | 415 | 184 | https://www.pccasegear.com/products/65126/phanteks-xt-pro-tempered-glass-case-satin-black |
| corsair-3500x-argb | 410 | 170 | https://www.corsair.com/it/en/explorer/diy-builder/cases/3500x-mid-tower-case/ (la RS-R ARGB declara 425; no confundir) |
| cooler-master-masterbox-q300l | 360 | 159 | https://legacy.coolermaster.com/en-eu/products/masterbox-q300l/ (original, no V2/V3) |
| lian-li-lancool-207 | 375 | 167 | https://www.newegg.com/lian-li-atx-mid-tower-steel-4-0mm-tempered-glass-cases-black-lancool-207/p/2AM-000Z-000D6 (conflicto 410/167 en tabla vs 375/180 en texto Lian Li; se usa el par conservador 375/167) |
| nzxt-h9-flow-2023 | 435 | 165 | https://support.nzxt.com/hc/en-us/articles/37840024628891-H9-2023-Series-Specs |
| lian-li-o11-vision-compact | 408 | 164 | https://kabyztech.com/product/lian-li-o11-vision-compact-atx-mid-tower-case-white/ |
| montech-air-100-argb | 330 | 161 | https://www.montechpc.com/air-100-argb |
| montech-air-903-max | 400 | 180 | https://www.montechpc.com/air-903-max |
| fractal-design-north-xl | 413 | 185 | https://www.newegg.com/fractal-design-atx-full-tower-north-steel-computer-cases-charcoal-black-fd-c-nor1x-02/p/N82E16811352216?Item=11-352-216& (413 con ventiladores frontales, 380 con radiador frontal; 185 sin soporte lateral, 155 con él en mesh) |
| nzxt-h6-flow | 365 | 163 | https://nzxt.com/en-intl/products/h6-flow (H6 Flow 2023) |

Sin poblar: `lian-li-a3-matx` (la GPU máx. depende de la posición y longitud de la fuente).

### GPU (`tdp`, por chipset + slug)

| Chipset + slug | TDP/TGP (W) | Fuente |
| --- | ---: | --- |
| Radeon RX 9060 XT / sapphire-pulse | 170 | https://www.sapphiretech.com/en/consumer/pulse-radeon-rx-9060-xt-16g-gddr6 (Typical Board Power del modelo) |
| Radeon RX 9070 XT / sapphire-pulse | 304 | https://www.sapphiretech.com/en/consumer/pulse-radeon-rx-9070-xt-16g-gddr6 |
| Radeon RX 6600 / asrock-challenger-d | 132 | https://www.amd.com/en/support/downloads/drivers.html/graphics/radeon-rx/radeon-rx-6000-series/amd-radeon-rx-6600.html (TBP de referencia; relojes de referencia en la ficha ASRock) |
| GeForce RTX 5060 Ti / asus-prime | 180 | https://www.nvidia.com/en-gb/geforce/graphics-cards/50-series/rtx-5060-family/ (TGP de referencia; boost por defecto de referencia) |
| GeForce RTX 4060 / msi-ventus-2x-black-oc | 120 | https://www.msi.com/Graphics-Card/GeForce-RTX-4060-VENTUS-2X-BLACK-8G-OC/Specification (MSI declara «115 W or 120 W»; se usa la cifra alta, conservadora para la fuente) |
| GeForce RTX 5060 Ti / msi-ventus-2x-plus-oc | 180 | https://us.msi.com/Graphics-Card/GeForce-RTX-5060-Ti-16G-VENTUS-2X-OC-PLUS/Specification |

Sin poblar (el fabricante no publica TBP/TGP del modelo OC y no se asume el de referencia): RX 9060 XT ASRock Challenger OC, RX 9070 XT Gigabyte GAMING OC, RX 7600 XT Gigabyte GAMING OC, RX 9070 XT ASUS PRIME OC, RTX 5070 ASUS PRIME OC.

### Disipadores

| Slug | Dato | Fuente |
| --- | --- | --- |
| arctic-liquid-freezer-iii-pro-360 | isLiquid, radiador 360 | https://www.arctic.de/en/blog/arctic-liquid-freezer-III-pro-cooling-performance-redefined |
| cooler-master-hyper-212-black-edition | heightMM 158 (oficial 158,8) | https://product-images.oprema.co.uk/documents/Doc_36454749.pdf |
| thermalright-phantom-spirit-120-se-argb | heightMM 154 | https://www.thermalright.com/product/phantom-spirit-120-se-argb/ |
| thermalright-phantom-spirit-120-se | heightMM 154 | https://www.thermalright.com/product/phantom-spirit-120-se/ |
| noctua-nh-d15-chromax-black | heightMM 168 (con ventiladores, config. por defecto) | https://www.noctua.at/en/support/faqs/how-can-i-ensure-both-case-and-ram-compatibility-with-my-nh-d15 |
| nzxt-kraken-360 | isLiquid, radiador 360 | https://nzxt.com/products/kraken-plus-360 (tamaño nominal) |
| nzxt-kraken-240 | isLiquid, radiador 240 | https://nzxt.com/en-intl/products/kraken-plus-240 (tamaño nominal) |
| corsair-nautilus-360-rs-argb | isLiquid, radiador 360 (396×120×27) | https://www.corsair.com/pl/en/explorer/diy-builder/cpu-coolers/corsair-nautilus-rs-and-rs-argb-aios-everything-you-need-to-know/ |
| arctic-liquid-freezer-iii-360-a-rgb | isLiquid, radiador 360 (398×120×38) | https://www.arctic.de/en/Liquid-Freezer-III-360-A-RGB-Black/ACFRE00144A |
| thermalright-assassin-x-120-refined-se | heightMM 148 | https://www.thermalright.com/product/assassin-x-120-refined-se/ |
| cooler-master-masterliquid-360l-core-argb | isLiquid, radiador 360 | https://legacy.coolermaster.com/en-global/products/masterliquid-360l-core-argb/ |
| id-cooling-se-214-xt-argb | heightMM 150 | https://www.idcooling.com/product/detail?id=276&name=SE-214-XT%20ARGB |

### CPU (`socket`)

AM5: 7600X, 9600X, 7700X, 9950X3D, 9700X (fichas oficiales AMD, p. ej. https://www.amd.com/en/products/processors/desktops/ryzen/7000-series/amd-ryzen-5-7600x.html).
AM4: 5500, 5600X, 5600, 5800X, 3600 (fichas oficiales AMD, p. ej. https://www.amd.com/en/products/processors/desktops/ryzen/5000-series/amd-ryzen-7-5800x.html).
LGA1700: i7-14700K, i9-14900K, i5-12400F (Intel, FCLGA1700: https://www.intel.com/content/www/us/en/products/compare.html?productIds=236799,236783,236773).
