import type { ChartInfo } from "../../moduloCitas/types/chartInfo";

export const chartInfo : ChartInfo[] = [
    {
        name: 'Stock por agotarse',
        value: 3,
    },
    {
        name: 'Stock agotado',
        value: 20,
    },
    {
        name: 'Stock vencido',
        value: 2,
    },
]

export const chartInfo2 : ChartInfo[] = [
    {
        name: 'Stock por agotarse',
        value: 3,
    },
    {
        name: 'Stock agotado',
        value: 20,
    },
    {
        name: 'Stock vencido',
        value: 2,
    },
]

export const data = [
  {
    name: 'Vacunas',
    uv: 120,   // stock actual
    pv: 60,    // stock mínimo recomendado
    amt: 200,  // capacidad máxima / stock óptimo
  },
  {
    name: 'Desparasitantes',
    uv: 80,
    pv: 40,
    amt: 150,
  },
  {
    name: 'Alimento perros',
    uv: 200,
    pv: 100,
    amt: 300,
  },
  {
    name: 'Alimento gatos',
    uv: 150,
    pv: 70,
    amt: 250,
  },
  {
    name: 'Productos de higiene',
    uv: 90,
    pv: 40,
    amt: 180,
  },
  {
    name: 'Accesorios (collares, correas)',
    uv: 60,
    pv: 30,
    amt: 120,
  },
  {
    name: 'Juguetes',
    uv: 45,
    pv: 20,
    amt: 100,
  },
];
