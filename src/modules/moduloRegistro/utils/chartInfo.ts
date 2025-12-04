import type { ChartInfo, ChartInfoBar } from "../types/chartInfo";

export const chartInfo : ChartInfo[] = [
    {
        name: 'Realizadas',
        value: 22,
    },
    {
        name: 'Canceladas',
        value: 29,
    },
    {
        name: 'Pendiente',
        value: 15,
    },
]

export const chartInfoBar : ChartInfoBar[] = [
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