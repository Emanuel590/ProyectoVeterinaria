import { CalendarCheck2, CalendarCog, CalendarDays, CalendarX2 } from "lucide-react";
import type { CardsInfo } from "../../../global/types/cardsInfoType";

export const cardsInfo : CardsInfo[] = [
    {
        nombre: 'Total Citas',
        icon: CalendarDays,
        color: '#27F5D3',   
        valor: 66
    },
    {
        nombre: 'Citas Pendientes',
        icon: CalendarCog,
        color: '#F5F527',
        valor: 15
    },
    {
        nombre: 'Citas Realizadas',
        icon: CalendarCheck2,
        color: '#3CF527',
        valor: 22
    },
    {
        nombre: 'Citas Canceladas',
        icon: CalendarX2,
        color: '#F52727',
        valor: 29
    }
];