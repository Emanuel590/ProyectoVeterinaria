import type { ColumnDef } from "@tanstack/react-table";
import { columnHelper } from "../../../layouts/dashBoardLayout/table/constants/helper";
import type { RazasResponse } from "../types/razasType";
import { BadgeCheck, CircleX, Edit } from "lucide-react";

export const columnsRazas = (
    onEstado: (id: number) => void,
    onEdit: (id: number) => void
): ColumnDef<RazasResponse, any>[] => [
        columnHelper<RazasResponse>().accessor("nombre", {
            header: "Nombre",
            cell: ({ getValue }) => <label>{getValue()}</label>,
        }),

        columnHelper<RazasResponse>().accessor("especieNombre", {
            header: "Especie",
            cell: ({ getValue }) => <span>{getValue()}</span>,
        }),

        columnHelper<RazasResponse>().accessor("estadoNombre", {
            header: "Estado",
            cell: ({ getValue }) => {
                const value = getValue();
                if (value === "Activo")
                    return <span className="px-3 py-1 bg-green-200 rounded-3xl">{value}</span>;
                if (value === "Inactivo")
                    return <span className="px-3 py-1 bg-red-200 rounded-3xl">{value}</span>;
                return <span className="px-3 py-1 bg-gray-200 rounded-3xl">{value}</span>;
            },
        }),

        columnHelper<RazasResponse>().display({
            id: "acciones",
            header: "Acciones",
            cell: ({ row }) => {
                const { razaID, estadoNombre } = row.original;
                const esActivo = estadoNombre === "Activo";

                return (
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => onEstado(razaID)}
                            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border
                            shadow-sm hover:shadow-md transition-all duration-150 text-xs font-medium cursor-pointer
                            ${esActivo
                                    ? "bg-red-50 text-red-700 border-red-200 hover:bg-red-100"
                                    : "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                                }`}
                        >
                            {esActivo ? <CircleX className="w-4 h-4" /> : <BadgeCheck className="w-4 h-4" />}
                            <span>{esActivo ? "Inactivo" : "Activo"}</span>
                        </button>

                        <button
                            type="button"
                            onClick={() => onEdit(razaID)}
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