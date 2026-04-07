import type { ChartInfo, ChartInfoBar } from "../types/chartInfo";

export const chartInfo = (pendientes: number, completadas: number, canceladas: number): ChartInfo[] => [
    {
        name: 'Realizadas',
        value: completadas,
    },
    {
        name: 'Canceladas',
        value: canceladas,
    },
    {
        name: 'Pendiente',
        value: pendientes,
    },
]

export const chartInfoBar = (fecha : string, orden : number) : ChartInfoBar[] => [
    {
        date: '2022-01-01',
        orders: 11,
    },
    {
        date: '2022-01-02',
        orders: 15,
    },
    {
        date: '2022-01-03',
        orders: 9,
    }
]