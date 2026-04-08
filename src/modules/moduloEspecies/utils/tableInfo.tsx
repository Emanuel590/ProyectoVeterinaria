import type { ColumnDef } from "@tanstack/react-table";
import type { EspeciesResponse } from "../types/EspeciesType";
import { columnHelper } from "../../../layouts/dashBoardLayout/table/constants/helper";


export const columnsEspecies = (
    onEstado: (citaID: number) => void,
    onEdit: (citaID: number) => void
): ColumnDef<EspeciesResponse, any>[] => [
        columnHelper<EspeciesResponse>().accessor("nombre", {
            header: "Nombre",
            cell: ({ getValue }) => <label>{getValue()}</label>,
        }),

        columnHelper<EspeciesResponse>().accessor("estado", {
            header: "Estado",
            cell: ({ getValue }) => {
                const value = getValue();
                if (value === "Pendiente") return <span className="px-3 py-1 bg-yellow-200 rounded-3xl">{value}</span>;
                if (value === "Cancelada") return <span className="px-3 py-1 bg-red-200 rounded-3xl">{value}</span>;
                return <span className="px-3 py-1 bg-green-200 rounded-3xl">{value}</span>;
            },
        }),

        columnHelper<EspeciesResponse>().display({
            id: "acciones",
            header: "Acciones",
            cell: ({ row }) => {
                return (
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => onEstado(row.original.especieID)}
                            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full 
            bg-[#30618C]/10 text-[#30618C] border border-[#30618C]/30 
            shadow-sm hover:bg-[#30618C]/20 hover:shadow-md 
            transition-all duration-150 text-xs font-medium cursor-pointer"
                        >
                            <span>Inactivo</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => onEdit(row.original.especieID)}
                            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full 
            bg-[#30618C]/10 text-[#30618C] border border-[#30618C]/30 
            shadow-sm hover:bg-[#30618C]/20 hover:shadow-md 
            transition-all duration-150 text-xs font-medium cursor-pointer"
                        >
                            <span>Editar</span>
                        </button>
                    </div>
                );
            },
        }),
    ];