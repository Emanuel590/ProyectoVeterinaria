import { CalendarCheck2, CalendarCog, CalendarDays, CalendarX2 } from "lucide-react";
import type { CardsInfo } from "../../../global/types/cardsInfoType";

export const cardsInfo  = (pendientes: number, completadas: number, canceladas: number): CardsInfo[] => [
    {
        nombre: 'Total Citas',
        icon: CalendarDays,
        color: '#27F5D3',   
        valor: pendientes + completadas + canceladas
    },
    {
        nombre: 'Citas Pendientes',
        icon: CalendarCog,
        color: '#F5F527',
        valor: pendientes
    },
    {
        nombre: 'Citas Realizadas',
        icon: CalendarCheck2,
        color: '#3CF527',
        valor: completadas
    },
    {
        nombre: 'Citas Canceladas',
        icon: CalendarX2,
        color: '#F52727',
        valor: canceladas
    }
];