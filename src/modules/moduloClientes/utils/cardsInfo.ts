import { User } from "lucide-react";
import type { CardsInfo } from "../../../global/types/cardsInfoType";

export const cardsInfo : CardsInfo[] = [
    {
        nombre: 'Total Clientes',
        icon: User,
        color: '#4ED636',   
        valor: 10
    },
    {
        nombre: 'Clientes Activos',
        icon: User,
        color: '#1FB7C4',
        valor: 10
    },
    {
        nombre: 'Clientes con citas pendientes',
        icon: User,
        color: '#D9CD07',
        valor: 10
    },
    {
        nombre: 'Clientes Inactivos',
        icon: User,
        color: '#FF000C',
        valor: 10
    }
];