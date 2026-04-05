import { User } from "lucide-react";
import type { CardsInfo } from "../../../global/types/cardsInfoType";

export const cardsInfo = (pendientes : number, clientesActivos : number, clientesInactivos : number): CardsInfo[] => [
    {
        nombre: 'Total Clientes',
        icon: User,
        color: '#4ED636',   
        valor: clientesActivos + clientesInactivos
    },
    {
        nombre: 'Clientes Activos',
        icon: User,
        color: '#1FB7C4',
        valor: clientesActivos
    },
    {
        nombre: 'Clientes con citas pendientes',
        icon: User,
        color: '#D9CD07',
        valor: pendientes
    },
    {
        nombre: 'Clientes Inactivos',
        icon: User,
        color: '#FF000C',
        valor: clientesInactivos
    }
];