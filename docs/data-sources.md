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

## Tramo 2026-12-11 (tarde)

### Cajas (`maxGpuLengthMM` / `maxCoolerHeightMM`)

| Slug | GPU máx. | Disipador máx. | Fuente |
| --- | ---: | ---: | --- |
| hyte-y70-touch-infinite | 390 | 180 | https://hyte.com/y70touch (conflicto con la tienda HYTE, 422; se usa el menor valor oficial) |
| phanteks-xt-pro-ultra | 415 | 184 | https://www.overclockers.co.uk/phanteks-xt-pro-ultra-atx-case-tempered-glass-window-white/CAS-PHK-01444.html |
| montech-air-903-base | 400 | 180 | https://www.scan.co.uk/products/montech-air-903-base-black-mid-tower-chassis-w-tempered-glass-3x-140mm-haf-fans-usb-c-e-atx-atx-matx |
| corsair-frame-4000d-rs-argb | 405 | 170 | https://www.corsair.com/us/en/explorer/diy-builder/cases/frame-4000d-series-everything-you-need-to-know/ (430 sin ventilador frontal, 405 con él) |
| nzxt-h3-flow | 352 | 170 | https://nzxt.com/en-intl/products/h3-flow (377 sin ventiladores frontales, 352 con ellos, 317 con radiador frontal) |
| fractal-design-terra | 322 | 48 | https://fractaldesign.freshdesk.com/support/solutions/articles/4000194849-terra-cpu-cooler-gpu-support (disipador 48–77 según posición del panel central; se usa el conservador 48) |
| antec-c5-argb | 410 | 160 | https://www.pccasegear.com/products/65660/antec-c5-argb-tg-case-white |
| fractal-design-pop-xl-air | 455 | 185 | https://www.pccasegear.com/products/57874/fractal-design-pop-xl-air-rgb-tg-clear-tint-black (455 con ventilador frontal) |
| lian-li-lancool-217 | 380 | 180 | https://lian-li.com/product/lancool-217/ |
| lian-li-o11-dynamic-evo-xl | 460 | 167 | https://lian-li.com/product/o11-dynamic-evo-xl/ |
| montech-king-95-pro | 420 | 175 | https://www.overclockers.co.uk/montech-king-95-pro-midi-tower-tempered-glass-argb-red/CAS-MON-01485.html (420 en configuración estándar) |
| fractal-design-meshify-c | 315 | 170 | https://assets.brack.ch/documents2/1/9/5/214998591/214998591.pdf (315 con ventilador frontal; disipador 170 en product sheet, 172 en algún listado) |
| cooler-master-masterbox-nr200 | 330 | 155 | http://grunexb2b.com/files/NR200_ProductSheet.pdf (NR200 original, no NR200P; 330 incl. conector) |
| okinos-aqua-3 | 320 | 164 | https://www.okinos.com/product/aqua-3-black-argb/ |

### GPU (`tdp`, por chipset + slug)

| Chipset + slug | TDP/TGP (W) | Fuente |
| --- | ---: | --- |
| Radeon RX 9070 XT / asrock-steel-legend | 304 | https://www.amd.com/en/products/graphics/desktops/radeon/9000-series/amd-radeon-rx-9070xt.html (relojes de referencia en ficha ASRock) |
| Arc B580 / intel-limited-edition | 190 | Guía oficial Intel Arc B-Series Quick Reference Guide V1.1 (cdrdv2-public.intel.com/839907) |
| GeForce RTX 5060 / msi-shadow-2x-oc | 145 | https://www.msi.com/Graphics-Card/GeForce-RTX-5060-8G-SHADOW-2X-OC/Specification |
| GeForce RTX 3050 6GB / msi-ventus-2x-oc | 70 | https://us.msi.com/Graphics-Card/GeForce-RTX-3050-VENTUS-2X-6G-OC/Specification |
| Radeon RX 9070 / asrock-challenger | 220 | https://www.amd.com/en/products/graphics/desktops/radeon/9000-series/amd-radeon-rx-9070.html (relojes de referencia) |
| Radeon RX 9070 XT / sapphire-nitro | 330 | https://www.sapphiretech.com/en/consumer/nitro-radeon-rx-9070-xt-16g-gddr6 |
| GeForce RTX 5070 Ti / gigabyte-windforce-sff | 300 | https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5070-family/ (modelo no-OC a boost de referencia) |
| Radeon RX 6600 / xfx-speedster-swft-210 | 132 | https://www.amd.com/en/support/downloads/drivers.html/graphics/radeon-rx/radeon-rx-6000-series/amd-radeon-rx-6600.html (relojes de referencia) |
| Radeon RX 7800 XT / powercolor-rx7800xt-16g-p | 263 | https://www.amd.com/en/products/graphics/desktops/radeon/7000-series/amd-radeon-rx-7800-xt.html (relojes de referencia) |
| Radeon RX 9070 XT / xfx-swift | 304 | https://www.amd.com/en/products/graphics/desktops/radeon/9000-series/amd-radeon-rx-9070xt.html (Swift no-OC, relojes de referencia) |

Sin poblar (OC sin TBP/TGP publicado): RX 9060 XT Gigabyte GAMING OC y XFX Swift OC, RTX 5060 Gigabyte WINDFORCE OC, RTX 5080 ASUS TUF OC, RTX 5090 AORUS MASTER, RX 9060 XT PowerColor Reaper, RTX 5070 Ti ASUS TUF OC. RTX 5070 PNY OC omitida por variante ambigua en el slug.

### Disipadores

Alturas oficiales: Peerless Assassin 120 SE ARGB/WHITE ARGB 155 (thermalright.com), ARCTIC Freezer 36 159 (arctic.de), Phantom Spirit 120 EVO 157, NH-D15 168 y NH-D15 G2 168 (noctua.at, config. por defecto), Dark Rock Pro 5 168 y Dark Rock 5 161 (bequiet.com), FROZN A620 PRO SE 157 y SE-903-XT 123 (idcooling.com), NH-L9x65 65, NH-L9a-AM5 37, NH-U12A chromax.black 158, NH-L12S 70 (modo low-profile de envío), Assassin King 120 SE ARGB 148, AXP90-X47 47, AK400 155 (deepcool.com).
Líquidas (isLiquid + radiador nominal): Liquid Freezer III Pro A-RGB 360, Kraken Elite 360 RGB, Kraken 360 RGB, TITAN 360 RX LCD, H150i ELITE LCD XT (360), MasterLiquid 240L Core ARGB, Hydroshift LCD 360S, Liquid Freezer III 240, Liquid Freezer III 280, NAUTILUS 360 RS (fichas oficiales de ARCTIC/NZXT/Corsair/Cooler Master/Lian Li).
Sin poblar: Wraith Prism y AK620 ZERO DARK (sin altura oficial localizada), Assassin X SE (tamaño ambiguo).

### CPU (`socket`, resto del top-100 pSEO)

AM5: Ryzen 7000/8000/9000 de escritorio (7600, 7500F, 7600X3D, 7700, 7900, 7900X, 7900X3D, 7950X, 7950X3D, 8400F, 8500G, 8600G, 8700F, 8700G, 9900X, 9900X3D, 9950X; p. ej. https://www.amd.com/en/products/processors/desktops/ryzen/7000-series/amd-ryzen-5-7600.html).
AM4: Ryzen 2000–5000 (2600, 2600X, 2700X, 3100, 3200G, 3400G, 3600X, 3700X, 3800X, 3900X, 4100, 4500, 5600G, 5600GT, 5600XT, 5700, 5700G, 5700X, 5700X3D, 5800XT, 5900X, 5900XT, 5950X).
LGA1700: Intel Core 12ª–14ª gen del top-100 (p. ej. https://www.intel.com/content/www/us/en/products/sku/236799/intel-core-i5-processor-14600k-24m-cache-up-to-5-30-ghz/specifications.html, FCLGA1700).
LGA1851: Core Ultra 200S (225F, 245K, 265K, 265KF, 285K). LGA1200: 10400F, 10700K, 11400F. LGA1151: 6700K, 7700K, 8700K, 9400F, 9600K, 9700K, 9900K. sTRX4: Threadripper 3970X, 3990X.

## Tramo 4 — 2026-12-11 (pasada de final del día, disipadores)

Alturas con fuente: NH-U12S chromax.black 158 (https://www.overclockers.co.uk/noctua-nh-u12s-chromax-pure-black-cpu-cooler/HS-03N-NC.html), Peerless Assassin 120 SE V3 155 (https://www.newegg.com/thermalright-peerless-assassin-120-se-v3-peerless-assassin-120mm-am5-am4-lga-1851-1700-115x-1200/p/1YF-0038-000Z2), AK620 ZERO DARK 160 (https://www.pccasegear.com/products/59018/deepcool-ak620-dual-tower-cpu-cooler-zero-dark-edition), Pure Rock 3 154 (https://www.scan.co.uk/products/be-quiet!-pure-rock-3-black-single-tower-4-heatpipes-120mm-pure-wings-3-fan-aluminium-copper), NH-D15S chromax.black 160 (https://www.ldlc.com/en/product/PB00396301.html), NH-D9L 110 (https://www.galaxus.de/en/s1/producttype/toplist/brand/cpu-coolers-29/noctua-346), Hyper 212 Spectrum V3 152 (https://manuals.plus/asin/B0BRBW94VL.pdf), Assassin Spirit 120 EVO y EVO Dark 156 (https://www.ldlc.com/en/product/PB00627289.html y https://www.overclockers.co.uk/thermalright-assassin-spirit-120-evo-dark-cpu-cooler-120-mm/COO-TLR-02667.html).
Líquidas con tamaño nominal en el propio nombre del modelo (isLiquid + radiador): ROG STRIX LC 360 RGB GUNDAM, ROG Ryujin III 360 ARGB Extreme, Kraken 240 RGB, NAUTILUS 240 RS ARGB, Kraken Elite 360 RGB (2024), Kraken Elite 360 (2024), iCUE LINK TITAN 360 RX RGB, Liquid Freezer III 240 A-RGB, Liquid Freezer III 420 A-RGB, HyperFlow ARGB 360. Sin poblar los AIO cuyo nombre no fija tamaño (Aqua Elite V3, Frozen Notte, Liquid Freezer III Pro sin sufijo, Galahad II, MAG CORELIQUID A13, TRYX Panorama) por ambigüedad de variante.
Cobertura disipadores top-100 pSEO: 70/100 con tamaño (antes 50/100).

## Tramo 5 — 2026-12-12 (pasada de mañana)

### GPU (`tdp`, resto del top-40 pSEO: 22/40 → 40/40)

| Chipset + modelo | TDP/TGP (W) | Fuente |
| --- | ---: | --- |
| Radeon RX 9060 XT / ASRock Challenger OC | 180 | https://www.digitalcitizen.life/asrock-amd-radeon-rx-9060-xt-challenger-16gb-oc-review/ (TBP máximo del modelo OC; la referencia AMD es 160) |
| Radeon RX 9070 XT / Gigabyte GAMING OC | 330 | https://www.techpowerup.com/gpu-specs/gigabyte-rx-9070-xt-gaming-oc.b11947 |
| Radeon RX 7600 XT / Gigabyte GAMING OC | 190 | https://www.wepc.com/gpu/review/gigabyte-gaming-oc-rx-7600-xt/ |
| Radeon RX 9070 XT / Asus PRIME OC | 317 | https://pokde.net/review/asus-prime-radeon-rx-9070-xt-oc-edition-review |
| GeForce RTX 5070 / Asus PRIME OC | 250 | https://www.hwcooling.net/en/test-asus-prime-geforce-rtx-5070-12gb-oc-ed-great-value/9/ (límite 250 W medido) |
| Radeon RX 9060 XT / Gigabyte GAMING OC | 182 | https://www.hwcooling.net/en/gigabyte-rx-9060-xt-gaming-oc-review-right-on-target/ (16 GB; la de 8 GB lista 10 W menos, se usa el mayor) |
| GeForce RTX 5070 / PNY OC | 250 | https://www.jbhifi.com.au/products/pny-geforce-rtx-5070-triple-fan-oc-12g-graphics-card-vcg507012tfxpb1-o |
| Radeon RX 9060 XT / XFX Swift OC | 182 | https://www.techpowerup.com/gpu-specs/xfx-swift-rx-9060-xt-white-triple-fan-oc-8-gb.b12678 (triple ventilador, 290 mm como en el dataset) |
| GeForce RTX 5060 / Gigabyte WINDFORCE OC | 145 | https://www.newegg.com/gigabyte-windforce-gv-n5060wf2oc-8gd-geforce-rtx-5060-8gb-graphics-card-double-fans/p/N82E16814932804 |
| GeForce RTX 5080 / Asus TUF GAMING OC | 360 | TGP de referencia RTX 5080 (https://gpu101.com/nvidia-geforce-rtx-5080-the-blackwell-flagship-killer/) |
| GeForce RTX 5090 / Gigabyte AORUS MASTER | 575 | https://www.techpowerup.com/gpu-specs/gigabyte-aorus-rtx-5090-d-master-ice.b12326 (misma placa, 360 mm) |
| Radeon RX 9060 XT / PowerColor Reaper | 160 | https://www.tomshardware.com/pc-components/gpus/amd-radeon-rx-9060-xt-16gb-review/7 (TBP oficial 160 W de la 16 GB) |
| GeForce RTX 5070 Ti / Asus TUF GAMING OC | 300 | https://www.techpowerup.com/gpu-specs/asus-tuf-gaming-rtx-5070-ti-oc-edition.b12079 |
| Radeon RX 7900 XTX / ASRock Phantom Gaming OC | 355 | https://videocardz.net/asrock-radeon-rx-7900-xtx-24gb-phantom-gaming-oc |
| Radeon RX 580 / XFX GTS XXX | 185 | https://www.techpowerup.com/gpu-specs/xfx-gts-rx-580-xxx-4-gb.b4481 (270 mm como en el dataset) |
| RTX 6000 Ada Generation / PNY VCNRTX6000ADA-PB | 300 | https://www.pny.com/en-eu/nvidia-rtx-6000-ada |
| GeForce RTX 4070 SUPER / Gigabyte WINDFORCE OC | 220 | https://versus.com/en/gigabyte-geforce-rtx-4070-super-windforce-oc-vs-gigabyte-geforce-rtx-4080-super-windforce |

Con esto, las páginas fuente+GPU+CPU (top-10 GPU) y caja+GPU del rango generado ya tienen TDP en todas las GPU.

### Disipadores (`heightMM`, top-100: 70/100 → 78/100)

Peerless Assassin 120 Black y White 157 (https://www.overclockers.co.uk/thermalright-peerless-assassin-120-black-dual-tower-cpu-air-cooler/COO-TLR-03280.html y modelo base blanco, misma altura: https://gamersnexus.net/coolers/champ-41-thermalright-peerless-assassin-cpu-cooler-review-benchmarks), NH-L9a-AM5 chromax.black 37 (https://www.kitguru.net/components/cooling/joao-silva/noctua-releases-two-nh-l9a-low-profile-coolers-for-am5-based-cpus/), Pure Rock Pro 3 155 (https://www.tweaktown.com/reviews/11035/be-quiet-pure-rock-pro-3-cpu-cooler/index.html), FROZN A410 BLACK 152 (https://cpucoolerpicks.net/best-single-tower-cpu-coolers/), Assassin X 120 R Digital ARGB 151 (https://cpucoolerpicks.net/best-thermalrlght-cpu-coolers/), Assassin X Refined SE ARGB 148 (https://triedbyte.com/best-cpu-coolers-for-pc-building/). Sin poblar los AIO sin tamaño en el nombre ni variantes ambiguas (Aqua Elite V3, Frozen Notte, Galahad II, TRYX Panorama, MAG CORELIQUID A13, Wraith Prism, Hyper 212 (2023)).

## Tramo 6 — 2026-12-12 (pasada de tarde, disipadores)

Alturas con fuente (top-100: 78/100 → 83/100): AMD Wraith Prism 93 (dimensiones 119×105×93 de la ficha oficial de AMD, citadas en https://pcnmobile.com/amd-wraith-cpu-cooler-review-stealth-vs-spire-vs-prism/), Thermalright Assassin X SE 148 (https://basic-tutorials.com/reviews/hardware-reviews/thermalright-assassin-x-120-se/, dimensiones 125×148×71), Thermalright Assassin X Refined SE RGB V2 148 (https://manuals.plus/asin/B0C53K3CCN, AX120R SE V2 120×71×148), Cooler Master Hyper 212 (2023) 152 (Hyper 212 Black RR-S4KK-25SN-R1, 125×74×152: https://toptek.com.au/product/cm-hyper-212-black-cpu-cooler-rr-s4kk-25sn-r1/), Cooler Master Hyper 212 RGB Black Edition 159 (158,8 oficiales, redondeo conservador al alza: https://www.tomshardware.com/reviews/cooler-master-hyper-212-black-edition-rgb-silencio,5967.html).
Sin poblar: AIO sin tamaño en el nombre (Aqua Elite V3/V4, Frozen Notte, Liquid Freezer III Pro sin sufijo, Galahad II Trinity/LCD, MAG CORELIQUID A13, TRYX Panorama SE/ARGB, Kraken Elite RGB 2025) e Intel E97379-001, por variante ambigua. Caja Lian Li A3-mATX sigue sin poblar: su GPU máx. oficial (415) depende de la posición/longitud de la fuente (258–415 según configuración), así que un único veredicto sería engañoso.

## Slugs GPU desambiguados — 2026-12-13 (pasada de mañana)

En el top-40 GPU, 5 slugs se repetían para gráficas distintas (sapphire-pulse = RX 9060 XT 240 mm y RX 9070 XT 320 mm; gigabyte-gaming-oc ×3; asus-prime-oc, gigabyte-windforce-oc y asus-tuf-gaming-oc ×2), así que una misma URL servía una sola de ellas (la última del rango; en fuente+GPU+CPU, la última del top-10, distinta en gigabyte-gaming-oc). Ahora cada una lleva su chipset en el slug (p. ej. sapphire-pulse-rx-9060-xt / -rx-9070-xt) y `functions/_middleware.js` redirige 301 las URL antiguas a la gráfica que servían en vivo. Además, `uniqueBySlug` deduplica duplicados exactos del dataset en las 3 plantillas pSEO (cajas 32/40, disipadores 83/100, CPU 97/100 únicos).

## Tramo 7 — 2026-12-24 (pasada x10 13:00, cajas Pop Air / H7 Flow 2024)

- Fractal Design Pop Air: GPU máx. 405 mm con ventilador frontal montado, disipador máx. 170 mm (ficha del fabricante reproducida en https://www.adorama.com/fractal-design-pop-air-tempered-glass-atx-mid-tower-case/p/fdcpoa1a02 y https://www.newegg.com/global/ae-en/black-fractal-design-pop-air-atx-mid-tower/p/N82E16811352167). No confundir con Pop Silent (380 mm) ni Pop XL Air.
- NZXT H7 Flow (2024): GPU máx. 410 mm, disipador máx. 185 mm (ficha oficial NZXT https://support.nzxt.com/hc/en-us/articles/40379376386203-H7-Flow-2024-Specs).
- Rango pSEO caja+GPU 40→42 para incluir ambas (quedan justo tras el corte anterior); CPU de cola 95→94 (sale Threadripper 3970X del rango generado) para seguir bajo el límite de 20.000 archivos de Cloudflare Pages.

## Tramo 8 — 2026-12-24 (pasada x10 19:01, cajas 3000D Airflow / MUSETEX Y6)

- Corsair 3000D Airflow: GPU máx. 360 mm, disipador máx. 170 mm (ficha oficial Corsair https://www.corsair.com/it/en/p/pc-cases/cc-9011251-ww/3000d-tempered-glass-Mid-Tower-black-cc-9011251-ww). Ojo: una RTX 5090 ASUS ROG Astral OC de 358 mm entra con solo +2 mm y un NH-D15 de 168 mm con +2 mm; con radiador frontal la Astral deja de caber.
- MUSETEX Y6: cifras en conflicto entre listados del fabricante (410/160 mm en la ficha de la versión de 7 ventiladores ARGB y 400/176 mm en el manual de la Y6-N5-W, https://manuals.plus/asin/B0C9H8XY75). Se poblan los mínimos conservadores 400/160 mm para no dar por buena una pieza que no entre; revisar si MUSETEX publica ficha única.
- Rango pSEO caja+GPU 42→44 para incluir ambas (quedan justo tras el corte anterior); CPU de cola 94→93 (sale Intel Core i5-11400F del rango generado) para seguir bajo el límite de 20.000 archivos de Cloudflare Pages.

## Tramo 9 — 2026-12-25 (pasada x10 08:00, cajas O11 Vision / X3 Mesh)

- Lian Li O11 Vision (original, no Compact): GPU máx. 430 mm, disipador máx. 174 mm (ficha del fabricante reproducida en https://pcandparts.com/product/lian-li-o11-vision-white/ y comparativas que citan la ficha oficial de Lian Li). No confundir con O11 Vision Compact (408/164 en dataset) ni con O11D EVO RGB (455/167); alguna review copia por error las cifras de la EVO RGB (455/167), se usan las de la ficha de la Vision.
- Montech X3 Mesh: GPU máx. 305 mm, disipador máx. 160 mm (ficha del fabricante reproducida en https://www.overclockers.co.uk/montech-x3-mesh-midi-tower-rgb-tempered-glass-black/CA-003-MO.html y https://www.newegg.com/montech-atx-micro-atx-mid-tower-x3-mesh-cases-black/p/2AM-00CN-00036). Ojo: una RTX 5070 Ti de 303 mm entra con solo +2 mm y un NH-D15 de 168 mm no cabe.
- Rango pSEO caja+GPU 44→49 para incluir ambas (duplicados intermedios deduplicados por uniqueBySlug); CPU de cola 93→92 (sale Ryzen 9 7900X3D del rango generado) para seguir bajo el límite de 20.000 archivos de Cloudflare Pages.

## Tramo 10 — 2026-12-25 (pasada x10 13:00, cajas Elite 301 Lite / FRAME 4000D)

- Cooler Master Elite 301 Lite: GPU máx. 365 mm SIN ventiladores frontales ni radiador, disipador máx. 163,5 mm (se pobla 163 conservador; product sheet del fabricante https://legacy.coolermaster.com/en-in/products/elite-301-lite/). Ojo: con ventiladores frontales hay que restar su grosor; una Astral 5090 de 358 mm deja de caber con ventiladores delante.
- Corsair FRAME 4000D (sin RS): ficha oficial Corsair declara GPU máx. 430 mm y disipador máx. 170 mm (https://www.corsair.com/us/en/p/pc-cases/cc-9011290-ww/frame-4000d-modular-mid-tower-pc-case-cc-9011290-ww), pero la comparativa oficial de Corsair da 405 mm de GPU (https://www.corsair.com/eu/bp/explorer/diy-builder/cases/corsair-3200d-vs-frame-4000d/), cifra ya usada para la FRAME 4000D RS ARGB; se puebla el mínimo conservador 405/170 mm.
- Rango pSEO caja+GPU 49→52 para incluir ambas (duplicado Terra intermedio deduplicado); CPU de cola 92→90 (sale Intel Core i7-6700K del rango generado) para seguir bajo el límite de 20.000 archivos de Cloudflare Pages.

## Tramo 11 — 2026-12-25 (pasada x10 19:01, cajas H6 Flow RGB / Prime AP201)

- NZXT H6 Flow RGB: GPU máx. 365 mm, disipador máx. 163 mm (ficha oficial NZXT https://nzxt.com/en-intl/products/h6-flow-rgb y soporte https://support.nzxt.com/hc/en-us/articles/40183529624347-H6-Flow-2023-Specs; mismo chasis que H6 Flow). Ojo: una Astral 5090 de 358 mm entra con solo +7 mm y un NH-D15 de 168 mm no cabe; no confundir con la H6 RGB+ (390/165).
- Asus Prime AP201: GPU máx. 338 mm, disipador máx. 170 mm (ficha oficial ASUS https://www.asus.com/uk/motherboards-components/cases/prime/asus-prime-ap201-microatx-case/techspec/). Micro-ATX/mini-ITX; no confundir con AP202 ni A21 (380/165).
- Rango pSEO caja+GPU 52→54 para incluir ambas; CPU de cola 90→88 (sale AMD Ryzen 9 3900X del rango generado; 89 era duplicado) para seguir bajo el límite de 20.000 archivos de Cloudflare Pages.

## Tramo 12 — 2026-12-26 (pasada x10 08:00, caja XR Wood)

- Montech XR Wood: GPU máx. 420 mm, disipador máx. 175 mm (ficha del fabricante reproducida en https://www.newegg.com/montech-atx-cases-steel-plastic-wood-computer-cases-atx-form-xr-wood-black/p/N82E16811970017?Item=N82E16811970017 y review con tabla de especificaciones https://geekawhat.com/montech-xr-wood-case-review/); mismas medidas que la XR original ya poblada.
- DeepCool CH160 sin poblar: su GPU máx. depende de la fuente (305 mm con SFX/SFX-L, 230 mm con ATX; disipador 172 mm), un único veredicto sería engañoso, igual que la A3-mATX.
- Rango pSEO caja+GPU 54→55 para incluir la XR Wood; CPU de cola 88→87 (sale Intel Core i5-14400 del rango generado) para seguir bajo el límite de 20.000 archivos de Cloudflare Pages.

## Tramo 13 — 2026-12-26 (pasada x10 10:45, caja X5M)

- Montech X5M: GPU máx. 405 mm, disipador máx. 165 mm (ficha del fabricante reproducida en https://www.newegg.com/global/kr-en/montech-micro-atx-cases-case-computer-cases-atx-form-black-x5m/p/N82E16811970029?Item=N82E16811970029 y https://www.scan.co.uk/products/montech-x5m-black-micro-atx-chassis-w-tempered-glass-4-x-120mm-argb-fans-usb30-matx-mitx). Micro-ATX/mini-ITX; no confundir con la X5 ATX (410/165 mm). Ojo: un NH-D15 de 168 mm se pasa por 3 mm.
- Rango pSEO caja+GPU 55→57 para incluir la X5M (la CH160 intermedia entra sin datos, noindex y fuera del sitemap); CPU de cola 87→86 (sale Intel Core i7-10700K del rango generado) para seguir bajo el límite de 20.000 archivos de Cloudflare Pages.

## Tramo 14 — 2026-12-26 (pasada x10 13:00, caja Antec C8)

- Antec C8 (Constellation C8): GPU máx. 440 mm, disipador máx. 175 mm (ficha del fabricante reproducida en https://www.overclockers.co.uk/antec-c8-argb-full-tower-white/CAS-ATC-02733.html y https://www.pccasegear.com/products/66167/antec-constellation-c8-dual-chamber-case-aluminum-white; full tower E-ATX/ATX/micro-ATX/ITX, fuente máx. 210 mm sin cable). No confundir con la C5 (410/160 mm) ni con la C8 Curve Wood (mismas medidas 440/175, otro frontal).
- Rango pSEO caja+GPU 57→59 para incluir la C8 (la entrada 58 es duplicado de la A3-mATX); sin recorte de CPU esta pasada: el build queda por debajo de 20.000 archivos, recortar cola en la siguiente ampliación si hace falta.

## Tramo 15 — 2026-12-26 (pasada x10 16:09, caja Versa H18)

- Thermaltake Versa H18: GPU máx. 350 mm SIN ventilador frontal, disipador máx. 155 mm, fuente máx. 220 mm (ficha del fabricante reproducida en https://www.scan.co.uk/products/thermaltake-versa-h18-black-micro-atx-chassis-with-window-microatx-mini-itx-120mm-fan-2x-usb20-usb30 y https://www.eteknix.com/thermaltake-versa-h18-micro-atx-chassis-review/). Micro-ATX/mini-ITX. Ojo: con ventilador frontal de 25 mm el hueco de gráfica baja a ~325 mm; una Astral 5090 de 358 mm no cabe ni sin ventilador y un Peerless Assassin de 155 mm queda en el límite exacto.
- Rango pSEO caja+GPU 59→60 para incluir la Versa H18; CPU de cola 86→85 para seguir bajo el límite de 20.000 archivos de Cloudflare Pages.

## Tramo 16 — 2026-12-26 (pasada x10 19:01, caja 5000D Airflow)

- Corsair 5000D Airflow: GPU máx. 420 mm, disipador máx. 170 mm, fuente máx. 250 mm (ficha oficial Corsair https://www.corsair.com/uk/en/p/pc-cases/cc-9011210-ww/5000d-airflow-tempered-glass-mid-tower-atx-pc-case-black-cc-9011210-ww). Mid-tower ATX/E-ATX; mismas medidas que la iCUE 5000D RGB Airflow y la 5000D sin Airflow; no confundir con la 4000D Airflow (360/170 mm). Ojo: un NH-D15 de 168 mm entra con solo +2 mm; un radiador frontal resta grosor al hueco de gráfica.
- Rango pSEO caja+GPU 60→63 para incluir la 5000D Airflow (la Silverstone Alta F2 intermedia entra sin datos, noindex y fuera del sitemap; la entrada 62 es duplicado de la H6 Flow RGB); CPU de cola 85→84 (sale Intel Core i5-9400F del rango generado) para seguir bajo el límite de 20.000 archivos de Cloudflare Pages.

## Tramo 17 — 2026-12-26 (pasada x10 21:00, caja H9 Elite)

- NZXT H9 Elite: GPU máx. 435 mm, disipador máx. 165 mm, fuente máx. 200 mm (ficha oficial NZXT https://nzxt.com/products/h9-elite y soporte https://support.nzxt.com/hc/en-us/articles/37840024628891-H9-2023-Series-Specs). Mismo chasis/medidas que la H9 Flow (2023) ya poblada; la Elite añade cristal superior y ventiladores RGB. Ojo: un NH-D15 de 168 mm no cabe (se pasa por 3 mm).
- Silverstone Alta F2 sin poblar: su GPU máx. depende de la orientación (354 mm estándar / 604 mm con I/O trasera; disipador 205 mm), un único veredicto sería engañoso, igual que la A3-mATX y la CH160.
- Rango pSEO caja+GPU 63→66 para incluir la H9 Elite (Ridge y 3500X intermedias entran sin datos, noindex y fuera del sitemap); CPU de cola 84→83 (sale AMD Ryzen 3 3100 del rango generado) para seguir bajo el límite de 20.000 archivos de Cloudflare Pages.

## Tramo 18 — 2026-12-27 (pasada x10 08:00, caja Ridge)

- Fractal Design Ridge PCIe 4.0: GPU máx. 335 mm sin SSD de 2,5" frontal y 325 mm con SSD instalado, disipador máx. 70 mm, fuente SFX/SFX-L hasta 130 mm (product sheet oficial del fabricante https://cdn.sanity.io/files/uxzbxy2o/production/0a886c56e7ba1f672acf612d4687aa3ee67328db.pdf). Se puebla el mínimo conservador 325/70 mm para no dar por buena una gráfica que no entre con el SSD montado. Ojo también al grosor/altura de la gráfica: 57 mm con los 2 ventiladores laterales de 140 mm (82 mm sin ellos) y 125 mm de altura con ventiladores superiores (137 mm sin ellos); mini-ITX/mini-DTX, riser PCIe 4.0 incluido.
- Sin ampliación de rango: la Ridge ya estaba dentro del rango pSEO caja+GPU (66); al poblar el dato sus combinaciones entran solas en índice/sitemap.

## Tramo 19 — 2026-12-27 (pasada x10 10:45, caja 3500X)

- Corsair 3500X (sin ARGB): cifras en conflicto en la propia Corsair — la ficha de producto declara GPU máx. 425 mm y disipador máx. 170 mm (https://www.corsair.com/us/en/p/pc-cases/cc-9011276-ww/3500x-mid-tower-pc-case-cc-9011276-ww), mientras la página de la serie 3500X declara 410 mm de GPU y 170 mm de disipador (https://www.corsair.com/it/en/explorer/diy-builder/cases/3500x-mid-tower-case/), cifra que reproducen Scan y Overclockers. Se puebla el mínimo conservador 410/170 mm, igual que la 3500X ARGB ya poblada (mismo chasis), para no dar por buena una gráfica que no entre. Fuente máx. 180 mm.
- Sin ampliación de rango: la 3500X ya estaba dentro del rango pSEO caja+GPU (66); al poblar el dato sus combinaciones entran solas en índice/sitemap.

## Tramo 20 — 2026-12-27 (pasada x10 13:00, caja Zalman T3 PLUS)

- Zalman T3 PLUS: GPU máx. 290 mm, disipador máx. 150 mm, fuente máx. 140 mm con bahía HDD (290 mm sin ella, según manual) (manual del fabricante reproducido en https://manuals.plus/zalman/t3-plus-matx-mini-tower-computer-case-manual.pdf y ficha reproducida en https://www.gifttree.co.nz/products/gift-tree-zalman-t3-plus-matx-mini-tower-black-case/). Micro-ATX/mini-ITX; no confundir con la antigua ZM-T3/T3 (GPU 250–300 mm según configuración). Ojo: una RTX 5070 Ti de 303 mm y un Peerless Assassin de 155 mm no caben; alguna review cita 300 mm de GPU, se usa la cifra del manual (290 mm).
- Rango pSEO caja+GPU 66→67 para incluir la T3 PLUS; sin recorte de CPU esta pasada (build por debajo de 20.000 archivos, recortar cola en la siguiente ampliación si hace falta).

## Tramo 21 — 2026-12-27 (pasada x10 16:09, caja FLUX PRO)

- Antec FLUX PRO: GPU máx. 455 mm, disipador máx. 190 mm (ficha del fabricante reproducida en https://gamersnexus.net/cases/best-case-2024-so-far-antec-flux-pro-review-benchmarks y https://www.scan.co.uk/products/antec-flux-pro-black-wood-full-tower-chassis-w-tempered-glass-4x-140mm-2x-120mm-fans-usb-c-e-atx-atx). Full-tower E-ATX (placas hasta 285 mm de ancho); radiador 420 mm delante o arriba, no ambos a la vez (420+360 mm combinado); fuente máx. condicional 180/300 mm con jaula HDD, 470 mm sin ella, 180 mm lateral. No confundir con la FLUX sin PRO.
- Rango pSEO caja+GPU 67→68 para incluir la FLUX PRO; CPU de cola 83→82 (sale Intel Core Ultra 5 245K del rango generado) para seguir bajo el límite de 20.000 archivos de Cloudflare Pages.

## Tramo 22 — 2026-12-27 (pasada x10 19:01, caja Elite 301)

- Cooler Master Elite 301 (sin Lite): GPU máx. 365 mm SIN ventiladores frontales ni radiador, disipador máx. 163,5 mm (se pobla 163 conservador), fuente ATX máx. 160 mm, radiador 280 mm arriba / 240 mm delante (product sheet del fabricante https://gzhls.at/blob/ldb/3/1/1/c/6ebc590a00b9f235395f4d15e37c9b9198b5.pdf y ficha reproducida en https://www.newegg.com/global/sg-en/cooler-master-micro-atx-mini-tower-steel-plastic-tempered-glass-case-white-elite-301/p/N82E16811119457?Item=N82E16811119457). Mismo chasis y medidas que la Elite 301 Lite ya poblada; la diferencia es ventiladores ARGB y USB-C de serie. Ojo: con los ventiladores frontales montados hay que restar su grosor, una Astral 5090 de 358 mm deja de caber.
- Rango pSEO caja+GPU 68→69 para incluir la Elite 301; sin recorte de CPU esta pasada (build por debajo de 20.000 archivos).

## Tramo 23 — 2026-12-27 (pasada x10 21:00, caja Jonsbo Z20)

- Jonsbo (Jonsplus) Z20: GPU máx. 363 mm, disipador máx. 164 mm (Intel) / 163 mm (AMD), radiador 240 mm arriba (manual/ficha del fabricante reproducidos en https://manuals.plus/asin/B0CWQK3LMB y https://www.guru3d.com/story/jonsbo-20-microatx-case-with-top-side-handle-released/). Se puebla 363/163 mm, el mínimo conservador entre plataformas, para no dar por bueno un disipador de 164 mm en AMD. Micro-ATX/mini-ITX con asa; fuente ATX corta recomendada (≤140 mm según el resto del hardware) o SFX/SFX-L. Ojo: una Astral 5090 de 358 mm entra con solo +5 mm.
- Rango pSEO caja+GPU 69→71 para incluir la Z20 (la entrada 69 es duplicado de la O11 Dynamic EVO XL); CPU de cola 82→81 para seguir bajo el límite de 20.000 archivos de Cloudflare Pages.

## Tramo 24 — 2026-12-28 (pasada x10 08:00, caja Pop Mini Air)

- Fractal Design Pop Mini Air: GPU máx. 365 mm con ventilador frontal montado, disipador máx. 170 mm, fuente ATX máx. 150 mm, radiador 240 mm delante o arriba (arriba limita RAM a 46 mm) (product sheet del fabricante reproducido en http://content.etilize.com/Manufacturer-Brochure/1074015344.pdf y ficha reproducida en https://www.pccasegear.com/products/57872/fractal-design-pop-mini-air-rgb-tg-clear-tint-black). Se puebla 365/170 mm, la cifra con ventilador frontal; sin él hay más hueco, pero con radiador frontal hay que restar su grosor. Micro-ATX/mini-ITX; no confundir con la Pop Mini Silent. Ojo: una Astral 5090 de 358 mm entra con solo +7 mm y un NH-D15 de 168 mm con +2 mm.
- Rango pSEO caja+GPU 71→72 para incluir la Pop Mini Air; sin recorte de CPU esta pasada (build por debajo de 20.000 archivos).

## Tramo 25 — 2026-12-28 (pasada x10 10:45, caja Azza Fighter)

- Azza Fighter (CSAZ-290): GPU máx. 320 mm, disipador máx. 155 mm, radiador frontal hasta 360 mm (manual del fabricante reproducido en https://manuals.plus/asin/B0DGFNGPPF). Mid-tower; dimensiones 390 x 195 x 450 mm. Ojo: una RX 9070 XT Sapphire Pulse de 320 mm y un Peerless Assassin 120 SE de 155 mm quedan ambos en el límite exacto (0 mm), sin margen para radiador/ventilador frontal extra ni para elevar el ventilador del disipador por RAM alta.
- Rango pSEO caja+GPU 72→73 para incluir la Fighter; CPU de cola 81→80 para seguir bajo el límite de 20.000 archivos de Cloudflare Pages.

## Tramo 26 — 2026-12-28 (pasada x10 13:00, caja MSI MAG Forge 321R Airflow)

- MSI MAG Forge 321R Airflow: GPU máx. 390 mm con ventilador frontal preinstalado, altura de gráfica máx. 150 mm, disipador máx. 160 mm, fuente máx. 200 mm sin bandeja HDD (160 mm con ella), radiador frontal hasta 240 mm y superior hasta 360 mm (ficha y manual del fabricante: https://www.msi.com/PC-Case/MAG-FORGE-321R-AIRFLOW/Specification y https://download-2.msi.com/archive/mnu_exe/case/MAGFORGE320R321R120A121AAIRFLOW_EN.pdf). Mid-tower ATX; no confundir con la 320R (mismo chasis y medidas, distinta configuración de ventiladores) ni con las 120A/121A (GPU máx. 330 mm). Ojo: un Peerless Assassin 120 SE de 155 mm entra con solo +5 mm y un NH-D15 de 168 mm no cabe.
- Rango pSEO caja+GPU 73→76 para incluir la 321R (las entradas 73 y 74 son duplicados de North XL y 4000D Airflow); sin recorte de CPU esta pasada (build por debajo de 20.000 archivos).

## Tramo 27 — 2026-12-28 (pasada x10 16:09, caja Jonsbo D32 PRO)

- Jonsbo D32 PRO: GPU máx. 365 mm; disipador máx. según modo de placa: modo A (placa normal) 170 mm Intel / 169 mm AMD, modo B (back-connect) 164 mm Intel / 163 mm AMD; radiador superior hasta 240 mm; fuente ATX máx. 150 mm con la gráfica en el primer slot (140 mm recomendado), 170 mm en el segundo (manual del fabricante reproducido en https://manuals.plus/asin/B0DMVS51H3). Micro-ATX/mini-ITX de 24 L; no confundir con la D32 STD ni con la variante Mesh. Se puebla 365/163 mm, el mínimo conservador entre modos y plataformas, para no dar por bueno un disipador que solo entre en modo A. Ojo: una Astral 5090 de 358 mm entra con solo +7 mm y un NH-D15 de 168 mm solo cabe en modo A.
- Rango pSEO caja+GPU 76→77 para incluir la D32 PRO; CPU de cola 80→79 para seguir bajo el límite de 20.000 archivos de Cloudflare Pages.

## Tramo 28 — 2026-12-28 (pasada x10 19:01, caja Lian Li A4-H20 X4)

- Lian Li A4-H20 X4 (A4-H2O, colaboración DAN Cases, riser PCIe 4.0): GPU máx. 322 mm (triple slot), disipador/bloque de CPU máx. 55 mm, radiador superior 240 mm con grosor total radiador+ventiladores máx. 55 mm, fuente SFX/SFX-L, mini-ITX de 11 L (326 x 140 x 244 mm) (ficha del fabricante reproducida en https://sclgaming.in/product/lian-li-a4-h2o-m-itx-micro-tower-cabinet-with-pcie-4-0-riser-cable-black-g99-a4h2ox4-in/ y nota de lanzamiento del fabricante reproducida en https://www.overclockers.com/lian-li-launches-a4-h2o-in-collaboration-with-dan-cases/). Se puebla 322/55 mm. Ojo: ningún disipador de torre cabe (55 mm = low-profile o bloque de líquida 240) y una RX 9070 XT Sapphire Pulse de 320 mm entra con solo +2 mm; el grosor triple slot también limita.
- Rango pSEO caja+GPU 77→78 para incluir la A4-H20 X4; sin recorte de CPU esta pasada (build por debajo de 20.000 archivos).

## Tramo 29 — 2026-12-28 (pasada x10 21:00, caja Okinos Cypress 3)

- Okinos Cypress 3 (micro-ATX, 372 x 210 x 402 mm): GPU máx. según posición de los ventiladores frontales: 285 mm con el ventilador en la parte trasera del panel frontal y 320 mm con el ventilador delante del panel; disipador máx. 164 mm (manual del fabricante reproducido en https://manuals.plus/asin/B0DQPR55H6). Se puebla 285/164 mm, el mínimo conservador válido en ambas posiciones de ventilador, para no dar por buena una gráfica que solo entre moviendo los ventiladores. Ojo: una RTX 5070 Ti de 303 mm solo cabe con los ventiladores delante (+17 mm), una RX 9070 XT Sapphire Pulse de 320 mm quedaría en el límite exacto en esa posición, y un NH-D15 de 168 mm no cabe.
- Rango pSEO caja+GPU 78→82 para incluir la Cypress 3 (las entradas 78-80 son duplicados de O11 Vision, North y C5 ARGB); CPU de cola 79→78 para seguir bajo el límite de 20.000 archivos de Cloudflare Pages.

## Tramo 30 — 2026-12-29 (pasada x10 08:00, caja Fractal Design Focus G)

- Fractal Design Focus G (ATX, 205 x 444 x 464 mm): GPU máx. 380 mm sin comprometer las bahías de disco, disipador máx. 165 mm, fuente máx. 230 mm, radiador frontal 280/240 mm y superior 240 mm (hoja de producto del fabricante reproducida en https://distrinode.co.za/documents/7350041084907/pc-case-fractal-design-focus-g-midi-tower-black-93902-leaflet.pdf?raw=1). Se puebla 380/165 mm. Ojo: una Astral 5090 de 358 mm entra con +22 mm y un NH-D15 de 168 mm no cabe por 3 mm; no confundir con la Focus G Mini (mismas medidas de GPU/disipador, micro-ATX).
- Rango pSEO caja+GPU 82→83 para incluir la Focus G; sin recorte de CPU esta pasada (build por debajo de 20.000 archivos).

## Tramo 31 — 2026-12-29 (pasada x10 10:45, caja Thermaltake View 170 ARGB)

- Thermaltake View 170 TG ARGB (CA-1Z4-00M1WN-00, micro-ATX/mini-ITX, 438 x 212 x 377,5 mm): GPU máx. 340 mm, disipador máx. 160 mm, fuente máx. 180 mm, radiador superior 280/240 mm y trasero 120 mm (manual y hoja de datos del fabricante reproducidos en https://distrinode.lv/documents/4711475645349/pc-case-thermaltake-view-170-tg-argb-snow-micro-tower-white-29415-leaflet.pdf y https://www.1fodiscount.com/ressources/site/document/product/presentation-de-la-gamme-pour-thermaltake-view-170-tg-noir_12014.pdf). Se puebla 340/160 mm. Ojo: una Astral 5090 de 358 mm no cabe (sobran 18 mm), un Peerless Assassin 120 SE de 155 mm entra con solo +5 mm y un NH-D15 de 168 mm no cabe.
- Rango pSEO caja+GPU 83→84 para incluir la View 170 ARGB; CPU de cola 78→77 para seguir bajo el límite de 20.000 archivos de Cloudflare Pages.

## Tramo 32 — 2026-12-29 (pasada x10 13:00, caja NZXT H5 Flow RGB (2024))

- NZXT H5 Flow RGB (2024) (CC-H52FB-R1/CC-H52FW-R1, semitorre ATX compacta, 465 x 225 x 430 mm): GPU máx. 410 mm, disipador máx. 170 mm, fuente máx. 200 mm, radiador frontal 360 mm y superior 240 mm (280 mm solo con memoria de perfil bajo) (ficha y soporte del fabricante: https://nzxt.com/en-intl/products/h5-flow-rgb?variant=1 y https://support.nzxt.com/hc/en-us/articles/40225168535451-H5-Flow-2024-Specs). Se puebla 410/170 mm. Ojo: una Astral 5090 de 358 mm entra con +52 mm y un NH-D15 de 168 mm con solo +2 mm; no confundir con la H5 Flow de 2022/2023 (365 mm de GPU).
- Rango pSEO caja+GPU 84→85 para incluir la H5 Flow RGB (2024); sin recorte de CPU esta pasada (build por debajo de 20.000 archivos).

## Tramo 33 — 2026-12-29 (pasada x10 16:09, caja NZXT H9 Flow RGB+ (2025))

- NZXT H9 Flow RGB+ (2025) (CM-H92FB-P1/CM-H92FW-P1, semitorre ATX de doble cámara, 506 x 315 x 481 mm): GPU máx. 459 mm con ventiladores frontales de menos de 56 mm de grosor (410 mm con una líquida de 420 mm de 56 mm en el frontal derecho), disipador máx. 165 mm, fuente máx. 200 mm, radiador frontal y superior de hasta 420 mm (ficha y soporte del fabricante: https://nzxt.com/en-intl/products/h9-flow-rgb-plus y https://support.nzxt.com/hc/en-us/articles/37159688790171-H9-Flow-2025-Specs). Se puebla 459/165 mm, la medida estándar del fabricante, declarando la condición de la líquida gruesa en el hub. Ojo: una Astral 5090 de 358 mm entra con +101 mm y un NH-D15 de 168 mm no cabe por 3 mm; no confundir con la H9 Flow de 2023 (435/165 mm).
- Rango pSEO caja+GPU 85→87 para incluir la H9 Flow RGB+ (2025) (la entrada 85 es un duplicado de Terra); CPU de cola 77→76 para seguir bajo el límite de 20.000 archivos de Cloudflare Pages.

## Tramo 34 — 2026-12-29 (pasada x10 19:01, caja Corsair 7000D AIRFLOW)

- Corsair 7000D AIRFLOW (CC-9011218-WW/CC-9011219-WW, torre completa ATX, 600 x 248 x 550 mm): GPU máx. 450 mm, disipador máx. 190 mm, fuente máx. 225 mm, radiadores de hasta 480 mm en frontal/lateral y 420 mm arriba (ficha del fabricante: https://www.corsair.com/us/en/p/pc-cases/cc-9011218-ww/7000d-airflow-full-tower-atx-pc-case-black-cc-9011218-ww?position=1&queryID=616fc5922287e8c579c5a955eeb08f34). Se puebla 450/190 mm. Ojo: una Astral 5090 de 358 mm entra con +92 mm y un NH-D15 de 168 mm con +22 mm; no confundir con la 7000X RGB de frontal de cristal.
- Rango pSEO caja+GPU 87→90 para incluir la 7000D AIRFLOW (las entradas 87-88 son duplicados de LANCOOL 207 y H9 Elite ya en rango); sin recorte de CPU esta pasada (build por debajo de 20.000 archivos).

## Tramo 35 — 2026-12-29 (pasada x10 21:00, caja Lian Li ODYSSEY X)

- Lian Li ODYSSEY X (TR-01X/TR-01A, torre completa de aluminio transformable Dynamic/Dynamic-R/Performance, 575,5 x 234 x 558,5 mm en modo Dynamic): GPU máx. 423 mm, disipador máx. 167 mm, fuente máx. 280 mm, radiadores de hasta 480 mm según modo (ficha del fabricante: https://lian-li.com/product/odyssey-x/). Se puebla 423/167 mm en las dos entradas del dataset. Ojo: una Astral 5090 de 358 mm entra con +65 mm y un Peerless Assassin 120 SE de 155 mm con +12 mm, pero un NH-D15 de 168 mm no cabe por 1 mm.
- Rango pSEO caja+GPU 90→91 para incluir la ODYSSEY X; sin recorte de CPU esta pasada (build por debajo de 20.000 archivos, margen estrecho).

## Tramo 36 — 2026-12-30 (pasada x10 08:00, caja Lian Li LANCOOL 216)

- Lian Li LANCOOL 216 (LAN216X, semitorre ATX, 480,9 x 235 x 491,7 mm, 2 ventiladores frontales de 160 mm + 1 trasero de 140 mm): GPU máx. 392 mm, disipador máx. 180,5 mm, fuente máx. 220 mm, radiadores de hasta 360 mm en frontal/superior (especificaciones del fabricante reproducidas en https://www.kitguru.net/components/cases/james-dawson/lian-li-lancool-216-case-review-atx-with-external-fan/ y https://www.tomshardware.com/news/lian-li-lancool-216-chassis). Se puebla 392/180 mm (180 conservador). Ojo: una Astral 5090 de 358 mm entra con +34 mm y un NH-D15 de 168 mm con +12 mm; radiador frontal resta grosor al espacio de GPU; no confundir con la LANCOOL 216 RGB (mismo chasis, ya poblada 392/180).
- Rango pSEO caja+GPU 91→92 para incluir la LANCOOL 216; CPU de cola 76→75 para seguir bajo el límite de 20.000 archivos de Cloudflare Pages (19.986 en el build anterior).

## Tramo 37 — 2026-12-30 (pasada x10 13:00, caja Thermaltake View 270 Plus TG ARGB)

- Thermaltake View 270 Plus TG ARGB (CA-1Y7-00M1WN-01 y variantes de color, semitorre E-ATX panorámica con cristal frontal y lateral, 456 x 230 x 454 mm, 3 ventiladores ARGB de 120 mm): GPU máx. 420 mm, disipador máx. 180 mm, fuente máx. 220 mm, radiador superior de hasta 360 mm (especificaciones del fabricante reproducidas en https://www.amazon.com/dp/B0D1MRJRKJ/ref=cm_sw_r_cso_fm_apin_dp_PVHG2N42N41BQFRXPPVF y https://www.pccasegear.com/products/69688/thermaltake-view-270-tempered-glass-argb-mid-tower-case-bubble-pink). Se puebla 420/180 mm en las entradas del dataset. Ojo: una Astral 5090 de 358 mm entra con +62 mm y un NH-D15 de 168 mm con +12 mm, pero el radiador máximo es de 360 mm arriba: 420 mm de gráfica no es un radiador de 420 mm.
- Rango pSEO caja+GPU 92→93 para incluir la View 270 Plus TG ARGB; sin recorte de CPU esta pasada (build anterior 19.900 archivos, margen suficiente).

## Tramo 38 — 2026-12-30 (pasada x10 16:09, caja Antec FLUX)

- Antec FLUX (semitorre E-ATX de hasta 330 mm de ancho de placa, frontal de madera de nogal, plataforma F-LUX): GPU máx. 408 mm, disipador máx. 180 mm, fuente máx. 235 mm incluyendo cables con HDD instalado (especificaciones del fabricante reproducidas en https://www.overclockers.co.uk/antec-flux-mid-tower-case-black/BG-CAS-ATC-03470.html y https://www.cannyclever.co.uk/shop/cases/antec-flux-mid-tower-gaming-case-1-x-usb-type-c-2-x-usb-3-0-tempered-glass-side-window-panel-multi-directional-vent-design-walnut-wood-accents-5-x-pre-installed-pwm-fans-e-atx-330mm-atx-m/). Se puebla 408/180 mm en las dos entradas del dataset. Ojo: una Astral 5090 de 358 mm entra con +50 mm y un NH-D15 de 168 mm con +12 mm; no confundir con la FLUX PRO (455/190 mm) ni con la FLUX Rear ARGB (400/180 mm, fuente máx. 170 mm sin cables).
- Rango pSEO caja+GPU 93→94 para incluir la FLUX; CPU de cola 75→74 para seguir bajo el límite de 20.000 archivos de Cloudflare Pages (19.980 en el build anterior).

## Tramo 39 — 2026-12-30 (pasada x10 19:01, caja Cooler Master MasterBox NR200P V2)

- Cooler Master MasterBox NR200P V2 (NR200PV2-KCNN-S00/NR200PV2-WCNN-S00, mini-ITX 18,25 L, 372 x 185 x 292 mm, gráfica solo vertical con riser PCIe 4.0): GPU máx. 357 mm superando el soporte frontal (grosor máx. 73 mm) y 334 mm sin superarlo (grosor máx. 80 mm), disipador máx. 67 mm, fuente SFX/SFX-L máx. 130 mm, radiador superior de hasta 280 mm (ficha del fabricante reproducida en https://api.tehnoteka.rs/uploads/2024/06/informacije-o-proizvodu-en-cooler-master-kuciste-masterbox-nr200p-v2-belo-666c2c67590c7.pdf y https://www.pcworld.com/article/2198773/cooler-masters-kickass-nr200p-case-now-fits-huge-gpus.html). Se puebla 334/67 mm conservador en las dos entradas del dataset, declarando la condición de los 357 mm en el hub. Ojo: una RX 9070 XT Sapphire Pulse de 320 mm entra con +14 mm, una Astral 5090 de 358 mm no cabe ni superando el soporte, y ninguna torre de aire cabe (67 mm: AIO 240/280 arriba o perfil bajo); no confundir con la NR200P original (330/155 mm) ni con la MAX V2.
- Rango pSEO caja+GPU 94→96 para incluir la NR200P V2 (la entrada 94 es la Lian Li A3 mATX, aún sin datos); Sin recorte de CPU esta pasada (build por debajo de 20.000 archivos).

## Tramo 40 — 2026-12-30 (pasada x10 21:00, caja Corsair 9000D RGB AIRFLOW)

- Corsair 9000D RGB AIRFLOW (CC-9011273-WW/CC-9011274-WW, super-torre SSI-EEB/E-ATX, 698 x 307 x 698 mm, 37 kg, sin ventiladores incluidos): GPU máx. 580 mm, disipador máx. 180 mm, fuente máx. 225 mm, radiadores de hasta 480 mm en frontal/superior (ficha oficial del fabricante: https://www.corsair.com/eu/en/p/pc-cases/cc-9011274-ww/9000d-rgb-airflow-super-full-tower-pc-case-cc-9011274-ww). Se puebla 580/180 mm en las entradas del dataset. Ojo: un artículo Explorer de la propia Corsair cita 400 mm de GPU; se declara la discrepancia en el hub (incluso con 400 mm, una Astral 5090 de 358 mm entra con +42 mm; con los 580 mm de la ficha, +222 mm) y un NH-D15 de 168 mm cabe con +12 mm. No confundir con la 7000D AIRFLOW (450/190 mm).
- Rango pSEO caja+GPU 96→98 para incluir la 9000D RGB AIRFLOW (la entrada 96 es un duplicado de Montech KING 95 PRO ya en rango); CPU de cola 74→73 para seguir bajo el límite de 20.000 archivos de Cloudflare Pages (19.974 en el build anterior).

## Tramo 41 — 2026-12-31 (pasada x10 08:00, caja Mars Gaming MC-S2)

- Mars Gaming MC-S2 (minitorre micro-ATX/mini-ITX, 351 x 185 x 300 mm, 1.757 g, rejilla frontal, ventana lateral, 2 ventiladores FRGB: frontal 120 mm + trasero 80 mm): GPU máx. 256 mm (anchura máx. 143 mm), disipador máx. 145 mm, fuente ATX, líquida frontal de hasta 240 mm solo con placas de hasta 200 mm de ancho (especificaciones del fabricante reproducidas en https://www.clasf.es/q/tiene-ventana-lateral/ y https://www.newhomepc.net/componentes/torres/caja-microatx-compacta-mars-gaming-mc-s2-white-frontal-con-ventilador-frgb). Se puebla 256/145 mm en las dos entradas del dataset. Ojo: una RX 9060 XT Sapphire Pulse de 240 mm entra con +16 mm, pero un Peerless Assassin 120 SE de 155 mm no cabe por 10 mm y una RTX 5070 Ti de 303 mm sobra 47 mm. La Thermaltake V100 Perforated (entrada anterior) se salta: su GPU máx. de 400 mm es sin la jaula de discos, medida condicional sin cifra conservadora.
- Rango pSEO caja+GPU 98→100 para incluir la MC-S2 (la entrada 98 es la Thermaltake V100 Perforated, aún sin datos); CPU de cola 73→72 para seguir bajo el límite de 20.000 archivos de Cloudflare Pages.

## Tramo 42 — 2026-12-31 (pasada x10 10:45, caja Corsair FRAME 4000D RS)

- Corsair FRAME 4000D RS (CC-9011312-WW/CC-9011313-WW, semitorre ATX modular, 487 x 239 x 486 mm, 3 ventiladores RS120 preinstalados): GPU máx. 430 mm, disipador máx. 170 mm, fuente máx. 220 mm, radiadores de hasta 360 mm en frontal/superior/lateral (ficha oficial del fabricante: https://www.corsair.com/eu/en/p/pc-cases/CC-9011312-WW/frame-4000d-rs-modular-mid-tower-pc-case-cc-9011312-ww y guía de la serie https://www.corsair.com/us/en/explorer/diy-builder/cases/corsair-frame-4000-series/). Se puebla 430/170 mm en las dos entradas del dataset. Ojo: una Astral 5090 de 358 mm entra con +72 mm, pero un NH-D15 de 168 mm cabe con solo +2 mm; no confundir con la antigua 4000D Airflow (360 mm de GPU) ni con la FRAME 4000D RS ARGB (mismo chasis, ventiladores ARGB).
- Rango pSEO caja+GPU 100→101 para incluir la FRAME 4000D RS; sin recorte de CPU esta pasada (build anterior 19.880 archivos, margen suficiente).

## Tramo 43 — 2026-12-31 (pasada x10 13:00, caja Fractal Design Focus 2)

- Fractal Design Focus 2 (FD-C-FOC2A-01 y variantes de color, semitorre ATX con frontal de malla): GPU máx. 405 mm con el ventilador frontal montado, disipador máx. 170 mm, fuente máx. 250 mm (175 mm recomendados), radiador frontal de hasta 360 mm y superior de hasta 240 mm con RAM de máximo 46 mm (product sheet oficial del fabricante reproducida en https://distrinode.nl/documents/7340172703457/pc-case-fractal-design-focus-2-atx-black-27913-leaflet.pdf). Se puebla 405/170 mm en las entradas del dataset. Ojo: una Astral 5090 de 358 mm entra con +47 mm y una RX 9070 XT Sapphire Pulse de 320 mm con +85 mm, pero un NH-D15 de 168 mm cabe con solo +2 mm; no confundir con la Focus G (380/165 mm).
- Rango pSEO caja+GPU 101→102 para incluir la Focus 2; CPU de cola 72→71 para seguir bajo el límite de 20.000 archivos de Cloudflare Pages (19.960 en el build anterior).

## Tramo 44 — 2026-12-31 (pasada x10 16:09, caja Asus ROG Strix Helios)

- Asus ROG Strix Helios (GX601, semitorre E-ATX, 250 x 565 x 591 mm, 18 kg, tres paneles de cristal templado): GPU máx. 450 mm, disipador máx. 190 mm, fuente máx. 220 mm, radiador frontal de hasta 420 mm (grosor radiador+ventilador máx. 90 mm) y superior de hasta 360 mm; 2 slots verticales adicionales que exigen cable riser de más de 200 mm para una gráfica en vertical (ficha oficial del fabricante: https://rog.asus.com/uk/cases/rog-strix-helios-model/spec/). Se puebla 450/190 mm en la entrada del dataset. Ojo: una Astral 5090 de 358 mm entra con +92 mm y un NH-D15 de 168 mm con +22 mm; el error típico es creer que la GPU vertical viene lista por los slots, sin riser >200 mm no hay montaje vertical.
- Rango pSEO caja+GPU 102→103 para incluir la ROG Strix Helios; sin recorte de CPU esta pasada (build anterior 19.874 archivos, margen suficiente).

## Tramo 45 — 2026-12-31 (pasada x10 19:01, caja Deepcool CH260)

- Deepcool CH260 (R-CH260-BKNGM0-G-1 y variantes de color/madera, minitorre micro-ATX/mini-ITX con conectores traseros, 438 x 225 x 312,5 mm, 5,3 kg, sin ventiladores incluidos): GPU máx. 388 mm con ventiladores frontales y 413 mm sin ellos, disipador máx. 174 mm, fuente ATX máx. 150 mm, radiador superior de hasta 360 mm y trasero de 120 mm (especificaciones del fabricante reproducidas en https://memox.co.uk/deepcool-ch260-micro-atx-pc-case-high-airflow-usb-c-360mm-radiator-support/ y https://xcellentpc.com/shop/pc-components-peripherals/cases/deepcool-ch260-white-micro-atx-mini-tower-case-tempered-glass-mesh-front/). Se puebla 388/174 mm conservador en las dos entradas del dataset, declarando los 413 mm sin ventiladores frontales en el hub. Ojo: una Astral 5090 de 358 mm entra con +30 mm y un NH-D15 de 168 mm con solo +6 mm; no incluye ventiladores y no admite placas ATX ni fuentes de más de 150 mm.
- Rango pSEO caja+GPU 103→104 para incluir la CH260; CPU de cola 71→70 para seguir bajo el límite de 20.000 archivos de Cloudflare Pages (19.954 en el build anterior).

## Tramo 46 — 2026-12-31 (pasada x10 21:00, caja Fractal Design Pop Air RGB)

- Fractal Design Pop Air RGB (semitorre ATX/micro-ATX/mini-ITX, 3 ventiladores Aspect 12 RGB incluidos): GPU máx. 405 mm con ventilador frontal montado, disipador máx. 170 mm, fuente máx. 170 mm, radiador frontal de hasta 280 mm, superior de hasta 240 mm con RAM máx. 46 mm y trasero de 120 mm (product sheet del fabricante Pop Air RGB & Pop Air: https://distrinode.dk/documents/7340172702986/fractal-design-pop-air-rgb-white-tg-clear-tint-130815-other-digital-assets-02.pdf). Se puebla 405/170 mm en la entrada del dataset. Ojo: una Astral 5090 de 358 mm entra con +47 mm y un NH-D15 de 168 mm con solo +2 mm; no admite radiador de 360 mm y no confundir con la Pop Silent (380 mm) ni la Pop XL Air.
- Rango pSEO caja+GPU 104→105 para incluir la Pop Air RGB; sin recorte de CPU esta pasada (19.867 archivos en el build anterior, margen suficiente).

## Tramo 47 — 2027-01-01 (pasada x10 08:00, caja Zalman CUBIX)

- Zalman CUBIX (minitorre micro-ATX/mini-ITX 17,1 L, 304 x 160 x 352 mm, 2,6 kg, acero 0,8T, 1 ventilador trasero de 80 mm): GPU máx. 260 mm, disipador máx. 137 mm según manual del fabricante y 135 mm en la ficha detallada de tienda, fuente ATX máx. 140 mm, sin radiador listado (manual reproducido en https://manuals.plus/asin/B0DVBYXC8K.pdf y resumen de especificaciones en https://insighttechdaily.com/zalman-cubix-compact-micro-atx-case-mini-itx-tax/). Se puebla 260/135 mm conservador en las dos entradas del dataset, declarando los 137 mm del manual en el hub. Ojo: una RX 9060 XT Sapphire Pulse de 240 mm entra con +20 mm, pero la Gigabyte GAMING OC de la misma GPU (281 mm) no cabe y un Peerless Assassin 120 SE de 155 mm tampoco; no confundir con la CUBIX-G (280/155 mm).
- Rango pSEO caja+GPU 105→106 para incluir la CUBIX; CPU de cola 70→69 para seguir bajo el límite de 20.000 archivos de Cloudflare Pages (19.947 en el build anterior).

## Tramo 48 — 2027-01-01 (pasada x10 10:45, caja Deepcool CG530 4F)

- Deepcool CG530 4F (R-CG530-BKADA4-G-1, semitorre ATX de doble cámara con cristal panorámico sin pilar, 440 x 285 x 399 mm, 4 ventiladores ARGB PWM de 120 mm incluidos, placas ATX/micro-ATX/mini-ITX): GPU máx. 410 mm, disipador máx. 160 mm, fuente ATX máx. 210 mm, radiadores de hasta 360 mm arriba/abajo y 280 mm en el lateral, sin ventilador trasero (especificaciones del fabricante reproducidas en https://www.scan.co.uk/products/deepcool-cg530-4f-white-mid-tower-reverse-connection-4x-120mm-argb-pwm-fans-windowed-usb-32-type-c y https://www.comx.co.za/R-CG530-BKADA4-G-1-DeepCool-CG530-4F-Black-dual-chamber-Mid-Tower-ATX-gaming-chassis-p-343025.php). Se puebla 410/160 mm en las dos entradas del dataset. Ojo: una Astral 5090 de 358 mm entra con +52 mm, pero un NH-D15 de 168 mm no cabe por 8 mm y un Peerless Assassin 120 SE de 155 mm deja solo +5 mm; el error típico es fiarse del tamaño panorámico para la torre.
- Rango pSEO caja+GPU 106→107 para incluir la CG530 4F; sin recorte de CPU esta pasada (19.861 archivos en el build anterior, margen suficiente).

## Tramo 49 — 2027-01-01 (pasada x10 13:00, caja NZXT H9 Flow (2025))
- NZXT H9 Flow (2025) (CM-H92FB-01/CM-H92FW-01, semitorre ATX de doble cámara, 506 x 315 x 481 mm, E-ATX hasta 277 mm/ATX/micro-ATX/mini-ITX, fuente máx. 200 mm): GPU máx. 459 mm con ventiladores frontales de <56 mm de grosor y 410 mm con líquida de 420 mm de 56 mm de grosor en el frontal derecho; disipador máx. 165 mm (ficha oficial https://nzxt.com/en-intl/products/h9-flow y https://support.nzxt.com/hc/en-us/articles/37159688790171-H9-Flow-2025-Specs). Se puebla la cifra conservadora 410/165 mm en las dos entradas del dataset para que el veredicto valga en cualquier configuración, declarando los 459 mm condicionales en el hub. Ojo: Astral 5090 de 358 mm entra con +52 mm incluso con líquida gruesa, Peerless Assassin 120 SE de 155 mm deja +10 mm y NH-D15 de 168 mm no cabe por 3 mm; no confundir con la H9 Flow (2023) 435/165.
- Rango pSEO caja+GPU 107→108 para incluir la H9 Flow (2025); CPU de cola 69→68 para no acercarse al límite de 20.000 archivos (19.941 en el build anterior).

## Tramo 50 — 2027-01-01 (pasada x10 16:09, caja Montech KING 65 PRO)
- Montech KING 65 PRO (semitorre ATX de doble cámara con cristal panorámico, placas ATX/micro-ATX/mini-ITX, 2 ventiladores laterales de 140 mm y 1 trasero de 120 mm ARGB incluidos): GPU máx. 420 mm, disipador máx. 175 mm, fuente ATX máx. 185 mm, radiador superior de hasta 360 mm y lateral de hasta 240 mm (especificaciones del fabricante reproducidas en https://www.tomshardware.com/pc-components/pc-cases/montech-king-65-pro-case-review y https://www.scan.co.uk/products/montech-king-65-pro-mid-tower-chassis-white-dual-chamber-2x-140mm-1x-120mm-argb-fans-6-port-fan-hub). Se puebla 420/175 mm en las dos entradas del dataset. Ojo: una Astral 5090 de 358 mm entra con +62 mm y un NH-D15 de 168 mm con +7 mm; el error típico es la fuente de más de 185 mm o la líquida lateral de 360 mm (lateral máx. 240 mm); no confundir con la KING 95 PRO (500/180 mm).
- Rango pSEO caja+GPU 108→109 para incluir la KING 65 PRO; sin recorte de CPU esta pasada (19.855 archivos en el build anterior, margen suficiente).

## Tramo 51 — 2027-01-01 (pasada x10 19:01, caja Deepcool CC560 V2)
- Deepcool CC560 V2 (semitorre ATX con cristal templado, placas E-ATX/ATX/micro-ATX/mini-ITX, 4 ventiladores LED de 120 mm incluidos): GPU máx. 370 mm, disipador máx. 165 mm en la ficha de la V2 y 163 mm en algunas variantes ARGB/Mesh, fuente ATX máx. 170 mm, radiador frontal de hasta 360 mm y superior de hasta 240 mm (especificaciones del fabricante reproducidas en https://www.scan.co.uk/products/deepcool-cc560-v2-white-mid-tower-chassis-w-tempered-glass-window-4x-120mm-led-fans-usb-30-atx-matx y https://techblackbox.com/deepcool-cc560-v2/). Se puebla 370/163 mm conservador en la entrada del dataset, declarando los 165 mm en el hub. Ojo: una Astral 5090 de 358 mm entra con solo +12 mm, un Peerless Assassin 120 SE de 155 mm con +8 mm y un NH-D15 de 168 mm no cabe; el radiador de 360 mm solo va en el frontal.
- Rango pSEO caja+GPU 109→110 para incluir la CC560 V2; CPU de cola 68→67 para seguir bajo el límite de 20.000 archivos de Cloudflare Pages (19.935 en el build anterior).

## Tramo 52 — 2027-01-01 (pasada x10 21:00, caja Fractal Design Define R5)
- Fractal Design Define R5 (FD-CA-DEF-R5-BK y variantes, semitorre ATX silenciosa 232 x 462 x 531 mm, 2 ventiladores Dynamic GP14 de 140 mm incluidos, hasta 8 bahías HDD): GPU máx. 310 mm con la jaula HDD superior instalada y 440 mm sin ella, disipador máx. 180 mm, fuente ATX máx. 190/170 mm con ventilador inferior de 120/140 mm o 300 mm sin ventilador inferior, radiadores de hasta 420 mm arriba (quitando la bahía ODD para 360/420) y 360 mm en el frontal sin bahías (especificaciones del fabricante reproducidas en https://www.pccasegear.com/products/29882 y https://www.newegg.com/fractal-design-atx-mid-tower-computer-case-black-fd-ca-def-r5-bko/p/N82E16811352056?Item=N82E16811352056). Se puebla 310/180 mm conservador en las entradas del dataset para que el veredicto valga con la jaula puesta, declarando los 440 mm sin jaula en el hub. Ojo: una RTX 5070 Ti de 303 mm entra con solo +7 mm con jaula, una RX 9070 XT de 320 mm y una Astral 5090 de 358 mm exigen quitar la jaula superior, y un NH-D15 de 168 mm cabe con +12 mm.
- Rango pSEO caja+GPU 110→111 para incluir la Define R5; sin recorte de CPU esta pasada (19.849 archivos en el build anterior, margen suficiente).

## Tramo 53 — 2027-01-02 (pasada x10 08:00, caja NZXT H510)
- NZXT H510 (CA-H510B, semitorre ATX compacta 210 x 460 x 428 mm con pies, placas ATX/micro-ATX/mini-ITX, 2 ventiladores Aer F120 incluidos arriba y atrás, frontal sólido): GPU máx. 381 mm sin refrigeración líquida frontal y 325 mm con radiador frontal instalado, disipador máx. 165 mm, radiador frontal de hasta 280 mm y trasero de 120 mm, gestión de cables 19-23 mm (especificaciones del fabricante reproducidas en https://www.xda-developers.com/nzxt-h510-vs-h510i/ y https://manuals.plus/asin/B07SGWLD2C). Se puebla 381/165 mm en las tres entradas del dataset, que es la configuración de serie sin radiador frontal, declarando en el hub que con radiador frontal el hueco de GPU baja a 325 mm. Ojo: una Astral 5090 de 358 mm entra con +23 mm sin radiador frontal pero NO cabe con él, una RTX 5070 Ti de 303 mm entra en ambos casos (+78/+22) y un NH-D15 de 168 mm no cabe por 3 mm; no confundir con H510 Flow/H510i/H510 Elite.
- Rango pSEO caja+GPU 111→112 para incluir la H510; CPU de cola 67→66 para seguir bajo el límite de 20.000 archivos de Cloudflare Pages (19.929 en el build anterior).

## Tramo 54 — 2027-01-02 (pasada x10 10:45, caja Lian Li Vector V100R)
- Lian Li Vector V100R (V100RX/V100RW, semitorre ATX panorámica 446 x 235,5 x 484,65 mm, placas ATX/micro-ATX incluidas back-connect, 4 ventiladores ARGB de 120 mm incluidos 3 laterales + 1 trasero): GPU máx. 420 mm, disipador máx. 178 mm, fuente ATX de menos de 220 mm, radiador superior de hasta 360 mm con altura total inferior a 60 mm (especificaciones del fabricante reproducidas en https://pcandparts.com/product/lian-li-vector-v100-mid-tower-tempered-glass-white/ y https://www.connect2aryans.com/lian-li-vector-v100r-white-gaming-case-price-in-pakistan). Se puebla 420/178 mm en las dos entradas del dataset. Ojo: una Astral 5090 de 358 mm entra con +62 mm y un NH-D15 de 168 mm con +10 mm; no confundir con la Vector V100R Mini (415/163,5 mm, fuente máx. 200 mm), donde el NH-D15 no cabe.
- Rango pSEO caja+GPU 112→113 para incluir la Vector V100R; sin recorte de CPU esta pasada (19.843 archivos en el build anterior, margen suficiente).

## Tramo 55 — 2027-01-02 (pasada x10 13:00, caja Cooler Master Q300L V2)
- Cooler Master Q300L V2 (Q300LV2-KGNN-S00, micro-ATX/mini-ITX 29 L, 387 x 230 x 383 mm con salientes / 370 x 210 x 370 mm sin salientes): GPU máx. 360 mm, disipador máx. 159 mm, fuente ATX máx. 160 mm, radiador frontal hasta 240 mm, 28 mm tras la bandeja (ficha del fabricante reproducida en https://www.avxperten.dk/files/119267/leaflet-128842-27860704.pdf y https://www.guru3d.com/story/meet-the-cooler-master-q300l-v2-mini-tower-pc-case/). Se puebla 360/159 mm en el dataset. Ojo: una Astral 5090 de 358 mm solo deja +2 mm (demasiado justo con radiador/ventiladores frontales), un Peerless Assassin 120 SE de 155 mm cabe con +4 mm y un NH-D15 de 168 mm no cabe.
- Rango pSEO caja+GPU 113→116 para incluir la Q300L V2 (dos duplicados intermedios no generan páginas nuevas); CPU de cola 66→65 (sale Intel Core i7-14700F) para seguir bajo el límite de 20.000 archivos de Cloudflare Pages (19.923 en el build anterior).

## Tramo 56 — 2027-01-02 (pasada x10 16:09, caja Antec C8 Wood)
- Antec C8 Wood (full tower E-ATX de doble cámara con frontal de madera, 464 x 303 x 476 mm, placas E-ATX de hasta 280 mm de ancho/ATX/micro-ATX/ITX, sin ventiladores incluidos, hasta 10 ventiladores de 120 mm y tres radiadores de 360 mm simultáneos en superior/inferior/lateral): GPU máx. 440 mm, disipador máx. 175 mm, fuente máx. 210 mm sin cables (especificaciones del fabricante reproducidas en https://www.neweggbusiness.com/antec-e-atx-full-tower-case-steel-plastic-glass-computer-case-black-c8-wood/p/9B-11-129-311?Item=9B-11-129-311 y https://www.overclockers.co.uk/antec-c8-wood-full-tower-black/CAS-ATC-02731.html). Se puebla 440/175 mm en las entradas del dataset. Ojo: una Astral 5090 de 358 mm entra con +82 mm y un NH-D15 de 168 mm con +7 mm; el error típico es dar por hecho que trae ventiladores: no incluye ninguno.
- Rango pSEO caja+GPU 116→117 para incluir la C8 Wood; sin recorte de CPU esta pasada (19.837 archivos en el build anterior, margen suficiente).
