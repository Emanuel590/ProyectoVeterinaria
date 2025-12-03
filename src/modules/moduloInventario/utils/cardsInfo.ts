import { PackageOpen, PackagePlus, PackageSearch, PackageX } from "lucide-react";
import type { CardsInfo } from "../../../global/types/cardsInfoType";

export const cardsInfo : CardsInfo[] = [
    {
        nombre: 'Stock Total',
        icon: PackagePlus,
        color: '#27F5D3',   
        valor: 25
    },
    {
        nombre: 'Stock Por Agotarse',
        icon: PackageSearch,
        color: '#F5F527',
        valor: 3
    },
    {
        nombre: 'Stock Agotado',
        icon: PackageOpen,
        color: '#F57627',
        valor: 20
    },
    {
        nombre: 'Stock Vencido',
        icon: PackageX,
        color: '#F52727',
        valor: 2
    }
];