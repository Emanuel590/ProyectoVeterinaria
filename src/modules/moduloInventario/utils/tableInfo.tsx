import type { ColumnDef } from "@tanstack/react-table"
import { columnHelper } from "../../../layouts/dashBoardLayout/table/constants/helper"
import { BadgeCheck, NotebookPen } from "lucide-react"
import type { InventarioInfo } from "../types/inventarioType"
import type { CategoriaInfo } from "../types/categoriaType"

columnHelper<InventarioInfo>()

export const inventario: InventarioInfo[] = [
    {
        id: 1,
        nombre: "Comida de perro",
        stock: 50,
        precio: 10,
        descripcion: "Comida de perro",
        categoria: "Comida de perro",
        estado: "Activo"
    },
    {
        id: 2,
        nombre: "Comida de gato",
        stock: 50,
        precio: 10,
        descripcion: "Comida de gato",
        categoria: "Comida de gato",

        estado: "Por Agotarse"
    },
    {
        id: 3,
        nombre: "Antibioticos",
        stock: 50,
        precio: 10,
        descripcion: "Antibioticos para infecciones",
        categoria: "Medicamentos",
        estado: "Agotado"
    },

]

export const categoria: CategoriaInfo[] = [
    {
        id: 1,
        nombre: "Comida de perro",
        estado: "Activo"
    },
    {
        id: 2,
        nombre: "Comida de gato",
        estado: "Activo"
    },
    {
        id: 3,
        nombre: "Medicamentos",
        estado: "Inactivo"
    }
]

export const columnsCategoria: ColumnDef<CategoriaInfo, any>[] = [
    columnHelper<CategoriaInfo>().accessor("id", {
        header: "ID",
        cell: (info) => info.getValue(),
    }),
    columnHelper<CategoriaInfo>().accessor("nombre", {
        header: "Nombre",
        cell: (info) => info.getValue(),
    }),
    columnHelper<CategoriaInfo>().accessor("estado", {
        header: "Estado",
        cell: ({ getValue }) => {
            const value = getValue()
            if (value === "Inactivo") {
                return (
                    <div className="flex items-center gap-2">
                        <span className="px-3 py-1 bg-red-200 rounded-3xl">
                            {value}
                        </span>
                    </div>
                )
            }
            return (
                <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-green-200 rounded">
                        {value}
                    </span>
                </div>
            )
        },

    }),
    columnHelper<CategoriaInfo>().display({
        id: "acciones",
        header: "Acciones",
        cell: () => {
            return (
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full 
                     bg-emerald-50 text-emerald-700 border border-emerald-200 
                     shadow-sm hover:bg-emerald-100 hover:shadow-md 
                     transition-all duration-150 text-xs font-medium"
                    >
                        <BadgeCheck className="w-4 h-4" />
                        <span>Estado</span>
                    </button>
                    <label
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full 
                     bg-[#30618C]/10 text-[#30618C] border border-[#30618C]/30 
                     shadow-sm hover:bg-[#30618C]/20 hover:shadow-md 
                     transition-all duration-150 text-xs font-medium cursor-pointer"
                        htmlFor="EditarCategoria"


                    >
                        <NotebookPen className="w-4 h-4" />
                        <span>Editar</span>
                    </label>
                </div>
            );
        },
    }),

];



export const columnsInventario: ColumnDef<InventarioInfo, any>[] = [
    columnHelper<InventarioInfo>().accessor("id", {
        header: "ID",
        cell: (info) => info.getValue(),
    }),
    columnHelper<InventarioInfo>().accessor("nombre", {
        header: "Nombre",
        cell: (info) => info.getValue(),
    }),
        columnHelper<InventarioInfo>().accessor("categoria", {
        header: "Categoria",
        cell: (info) => info.getValue(),
    }),
    columnHelper<InventarioInfo>().accessor("stock", {
        header: "Stock",
        cell: (info) => info.getValue(),
    }),
    columnHelper<InventarioInfo>().accessor("precio", {
        header: "Precio",
        cell: (info) => info.getValue(),
    }),
    columnHelper<InventarioInfo>().accessor("descripcion", {
        header: "Descripcion",

    }),
    columnHelper<InventarioInfo>().accessor("estado", {
        header: "Estado",
        cell: ({ getValue }) => {
            const value = getValue()
            if (value === "Por Agotarse") {
                return (
                    <div className="flex items-center gap-2">
                        <span className="px-3 py-1 bg-yellow-200 rounded-3xl">
                            {value}
                        </span>
                    </div>
                )
            } else if (value === "Agotado") {
                return (
                    <div className="flex items-center gap-2">
                        <span className="px-3 py-1 bg-red-200 rounded-3xl">
                            {value}
                        </span>
                    </div>
                )
            }
            return (
                <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-green-200 rounded">
                        {value}
                    </span>
                </div>
            )
        },

    }),
    columnHelper<InventarioInfo>().display({
        id: "acciones",
        header: "Acciones",
        cell: () => {
            return (
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full 
                     bg-emerald-50 text-emerald-700 border border-emerald-200 
                     shadow-sm hover:bg-emerald-100 hover:shadow-md 
                     transition-all duration-150 text-xs font-medium"
                    >
                        <BadgeCheck className="w-4 h-4" />
                        <span>Estado</span>
                    </button>
                    <label
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full 
                     bg-[#30618C]/10 text-[#30618C] border border-[#30618C]/30 
                     shadow-sm hover:bg-[#30618C]/20 hover:shadow-md 
                     transition-all duration-150 text-xs font-medium cursor-pointer"
                        htmlFor="EditarInventario"


                    >
                        <NotebookPen className="w-4 h-4" />
                        <span>Editar</span>
                    </label>
                </div>
            );
        },
    }),

];
