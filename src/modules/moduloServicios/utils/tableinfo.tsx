import type { ColumnDef } from "@tanstack/react-table";
import { BadgeCheck, CircleX, Edit } from "lucide-react";
import { columnHelper } from "../../../layouts/dashBoardLayout/table/constants/helper";





export const columnsServicio = (

): ColumnDef<ServicioResponse, any>[] => [
        columnHelper<ServicioResponse>().accessor("nombre", {
            header: "Nombre",
            cell: (info) => info.getValue(),
        }),
                columnHelper<ServicioResponse>().accessor("precio", {
            header: "Costo",
            cell: (info) => {
                const valor = info.getValue()
                return valor ? `₡${valor}` : 'No disponible'
            },
        }),

        columnHelper<ServicioResponse>().accessor("estado", {
            header: "Estado",
            cell: ({ getValue }) => {
                const value = getValue();
                if (value === "Activo") {
                    return <span className="px-3 py-1 bg-green-200 rounded-3xl">{value}</span>;
                }
                if (value === "Inactivo") {
                    return <span className="px-3 py-1 bg-red-200 rounded-3xl">{value}</span>;
                }
                return <span className="px-3 py-1 bg-gray-200 rounded-3xl">{value}</span>;
            },
        }),

        columnHelper<ServicioResponse>().display({
            id: "acciones",
            header: "Acciones",
            cell: ({ row }) => {
                const id = row.original.servicioID;
                const estado = row.original.estado;
                const value = estado === "Activo" ? "Inactivo" : "Activo";

                return (
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full 
                ${value === "Activo" ? "text-emerald-700 bg-emerald-50" : "bg-red-50 text-red-700 border border-red-200 shadow-sm hover:bg-red-100"} border border-emerald-200 
              shadow-sm hover:bg-emerald-100 hover:shadow-md
              transition-all duration-150 text-xs font-medium cursor-pointer`}
                        >
                            {
                                value === "Activo" ? <BadgeCheck className="w-4 h-4" /> : <CircleX className="w-4 h-4" />}
                            <span>{
                                value
                            }</span>
                        </button>

                        <button
                            type="button"
                            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full 
              bg-[#30618C]/10 text-[#30618C] border border-[#30618C]/30 
              shadow-sm hover:bg-[#30618C]/20 hover:shadow-md 
              transition-all duration-150 text-xs font-medium cursor-pointer"
                        >
                            <Edit className="w-4 h-4" />
                            <span>Editar</span>
                        </button>
                    </div>
                );
            },
        }),
    ];
