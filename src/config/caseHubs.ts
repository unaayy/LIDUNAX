// Hubs de compra por caja: clave = slug de la caja en el dataset.
// Solo cajas con hub publicado (ES/EN); el resto no enlaza (sin 404 internos).
export const CASE_HUBS: Record<string, { name: string; path: string }> = {
  'corsair-4000d-airflow': { name: 'Corsair 4000D Airflow', path: '/corsair-4000d-airflow-que-grafica-y-disipador-caben' },
  'fractal-design-north': { name: 'Fractal Design North', path: '/fractal-design-north-que-grafica-y-disipador-caben' },
};
