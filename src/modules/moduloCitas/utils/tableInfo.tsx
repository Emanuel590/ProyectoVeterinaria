import type { ColumnDef } from "@tanstack/react-table"
import { columnHelper } from "../../../layouts/dashBoardLayout/table/constants/helper"
import { BadgeCheck, NotebookPen } from "lucide-react"
import type { CitasInfo } from "../types/citasInfo"

columnHelper<CitasInfo>()



export const citasAgregar: CitasInfo[] = [
    {
        id: 1,
        nombreCliente: "Alvaro ",
        TipoMascota: "Perro",
        CantidadMascotas: 3,
        descripcionCita: "Cita de mascota",
        FechaCita: new Date(2025, 11, 4, 10, 30),
        Servicio: "Control / Seguimiento",
        EstadoCita: "Pendiente"
    },
    {
        id: 2,
        nombreCliente: "Maria ",
        TipoMascota: "Gatos",
        CantidadMascotas: 2,
        descripcionCita: "Cita de mascota",
        FechaCita: new Date(2025, 11, 4, 10, 30),
        Servicio: "Cirugia / Castración",
        EstadoCita: "Pendiente"
    },
    {
        id: 3,
        nombreCliente: "Juan ",
        TipoMascota: "Perro",
        CantidadMascotas: 1,
        descripcionCita: "Cita de mascota",
        FechaCita: new Date(2025, 11, 4, 10, 30),
        Servicio: "Vacunación",
        EstadoCita: "Pendiente"
    }
]


export const columnsCita: ColumnDef<CitasInfo, any>[] = [
    columnHelper<CitasInfo>().accessor("id", {
        header: "ID",
        cell: (info) => info.getValue(),
    }),
    columnHelper<CitasInfo>().accessor("nombreCliente", {
        header: "Nombre",
        cell: ({ getValue }) => {
            const value = getValue()
            return (
                <label
                    className=" cursor-pointer"
                >{value}</label>
            )
        },
    }),
    columnHelper<CitasInfo>().accessor("TipoMascota", {
        header: "Tipo",
        cell: (info) => info.getValue(),
    }),
    columnHelper<CitasInfo>().accessor("CantidadMascotas", {
        header: "Mascotas",
        cell: (info) => info.getValue(),
    }),

    columnHelper<CitasInfo>().accessor("FechaCita", {
        header: "Fecha",
    }),
        columnHelper<CitasInfo>().accessor("Servicio", {
        header: "Servicio",
    }),
    columnHelper<CitasInfo>().accessor("EstadoCita", {
        header: "Estado",
        cell: ({ getValue }) => {
            const value = getValue()
            if (value === "Pendiente") {
                return (
                    <div className="flex items-center gap-2">
                        <span className="px-3 py-1 bg-yellow-200 rounded-3xl">
                            {value}
                        </span>
                    </div>
                )
            } else if (value === "Cancelada") {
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
    columnHelper<CitasInfo>().display({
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
                        htmlFor="EditarCitas"

                    >
                        <NotebookPen className="w-4 h-4" />
                        <span>Editar</span>
                    </label>
                </div>
            );
        },
    }),

];
