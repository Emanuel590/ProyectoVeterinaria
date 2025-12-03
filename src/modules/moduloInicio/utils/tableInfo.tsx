import type { ColumnDef } from "@tanstack/react-table"
import { columnHelper } from "../../../layouts/dashBoardLayout/table/constants/helper"
import type { CitasDia } from "../types/citasInfoType"
import { BadgeCheck, NotebookPen } from "lucide-react"

columnHelper<CitasDia>()

export const citasDia: CitasDia[] = [
    {
        id: 1,
        nombre: "Alvaro Villalobos",
        mascota: "Perro",
        razon: "Cita con el veterinario",
        fecha: new Date(2025, 11, 4, 10, 30),
        hora: '9:00 AM',
        estado: "Pendiente"
    },
    {
        id: 2,
        nombre: "Maria Garcia",
        mascota: "Perro",
        razon: "Cita con el veterinario",
        fecha: new Date(2025, 11, 4, 10, 30),
        hora: '10:30 AM',
        estado: "Pendiente"
    },
    {
        id: 3,
        nombre: "Juan Perez",
        mascota: "Perro",
        razon: "Cita con el veterinario",
        fecha: new Date(2025, 11, 4, 10, 30),
        hora: '8:35 AM',
        estado: "Pendiente"
    },
]


export const columnsCitasDia: ColumnDef<CitasDia, any>[] = [
    columnHelper<CitasDia>().accessor("id", {
        header: "ID",
        cell: (info) => info.getValue(),
    }),
    columnHelper<CitasDia>().accessor("nombre", {
        header: "Nombre",
        cell: (info) => info.getValue(),
    }),
    columnHelper<CitasDia>().accessor("mascota", {
        header: "Mascota",
        cell: (info) => info.getValue(),
    }),
    columnHelper<CitasDia>().accessor("razon", {
        header: "Razón",
        cell: (info) => info.getValue(),
    }),
    columnHelper<CitasDia>().accessor("fecha", {
        header: "Fecha",

    }),
    columnHelper<CitasDia>().accessor("hora", {
        header: "Hora",
        cell: (info) => info.getValue(),
    }),
    columnHelper<CitasDia>().accessor("estado", {
        header: "Estado",
        cell: ({ getValue }) => {
            const value = getValue()
            if (value === "Pendiente") {
                return (
                    <div className="flex items-center gap-2">
                        <span className="px-3 py-1 bg-yellow-300 rounded-3xl">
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
    columnHelper<CitasDia>().display({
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
                        htmlFor="EditarUsuario"
                    >
                        <NotebookPen className="w-4 h-4" />
                        <span>Editar</span>
                    </label>
                </div>
            );
        },
    }),

];
