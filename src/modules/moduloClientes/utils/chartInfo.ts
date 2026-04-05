import type { ChartInfo } from "../../moduloCitas/types/chartInfo";

export const chartInfo = (clientesActivos : number, clientesInactivos : number, pendientes : number) : ChartInfo[] => [
    {
        name: 'Activos',
        value: clientesActivos,
    },
    {
        name: 'Inactivos',
        value: clientesInactivos,
    },
    {
        name: 'Pendiente de Citas',
        value: pendientes,
    },
]