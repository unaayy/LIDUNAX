// Hubs de compra por chipset: clave = campo `brand` del dataset de GPU.
// Solo chipsets con hub publicado (ES/EN); el resto no enlaza (sin 404 internos).
export const GPU_HUBS: Record<string, { chip: string; path: string }> = {
  'Arc B580': { chip: 'Arc B580', path: '/arc-b580-que-caja-y-fuente-necesita' },
  'GeForce RTX 3050 6GB': { chip: 'RTX 3050', path: '/rtx-3050-que-caja-y-fuente-necesita' },
  'GeForce RTX 3060 12GB': { chip: 'RTX 3060', path: '/rtx-3060-que-caja-y-fuente-necesita' },
  'GeForce RTX 4060': { chip: 'RTX 4060', path: '/rtx-4060-que-caja-y-fuente-necesita' },
  'GeForce RTX 4070 SUPER': { chip: 'RTX 4070 SUPER', path: '/rtx-4070-super-que-caja-y-fuente-necesita' },
  'GeForce RTX 5060': { chip: 'RTX 5060', path: '/rtx-5060-que-caja-y-fuente-necesita' },
  'GeForce RTX 5060 Ti': { chip: 'RTX 5060 Ti', path: '/rtx-5060-ti-que-caja-y-fuente-necesita' },
  'GeForce RTX 5070': { chip: 'RTX 5070', path: '/rtx-5070-que-caja-y-fuente-necesita' },
  'GeForce RTX 5070 Ti': { chip: 'RTX 5070 Ti', path: '/rtx-5070-ti-que-caja-y-fuente-necesita' },
  'GeForce RTX 5080': { chip: 'RTX 5080', path: '/rtx-5080-que-caja-y-fuente-necesita' },
  'GeForce RTX 5090': { chip: 'RTX 5090', path: '/rtx-5090-que-caja-y-fuente-necesita' },
  'Radeon RX 580': { chip: 'RX 580', path: '/rx-580-que-caja-y-fuente-necesita' },
  'Radeon RX 6600': { chip: 'RX 6600', path: '/rx-6600-que-caja-y-fuente-necesita' },
  'Radeon RX 7600 XT': { chip: 'RX 7600 XT', path: '/rx-7600-xt-que-caja-y-fuente-necesita' },
  'Radeon RX 7800 XT': { chip: 'RX 7800 XT', path: '/rx-7800-xt-que-caja-y-fuente-necesita' },
  'Radeon RX 7900 XTX': { chip: 'RX 7900 XTX', path: '/rx-7900-xtx-que-caja-y-fuente-necesita' },
  'Radeon RX 9060 XT': { chip: 'RX 9060 XT', path: '/rx-9060-xt-que-caja-y-fuente-necesita' },
  'Radeon RX 9070': { chip: 'RX 9070', path: '/rx-9070-que-caja-y-fuente-necesita' },
  'Radeon RX 9070 XT': { chip: 'RX 9070 XT', path: '/rx-9070-xt-que-caja-y-fuente-necesita' },
};
