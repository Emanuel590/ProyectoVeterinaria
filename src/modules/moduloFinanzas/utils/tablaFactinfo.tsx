import { getCoreRowModel, getSortedRowModel, useReactTable, type ColumnDef } from "@tanstack/react-table"
import { columnHelper } from "../../../layouts/dashBoardLayout/table/constants/helper"
import { BadgeCheck, NotebookPen } from "lucide-react"
import type { FacturasResponse } from "../types/tableFacInfo"


columnHelper<FacturasResponse>()

export const columnsFac = (
  onDetalle: (factura: FacturasResponse) => void
): ColumnDef<FacturasResponse, any>[] => [
  columnHelper<FacturasResponse>().accessor("usuario", {
    header: "Nombre",
    cell: ({ getValue, row }) => {
      const factura = row.original; 
      const value = getValue(); 

      return (
        <label
          htmlFor="FacDetalle"
          className="cursor-pointer"
          onClick={() => onDetalle(factura)}
        >
          {value}
        </label>
      );
    },
  }),

    columnHelper<FacturasResponse>().accessor("fecha", {
        header: "Fecha",
    }),
    columnHelper<FacturasResponse>().accessor("monto", {
        header: "Monto",
    }),
    columnHelper<FacturasResponse>().accessor("detalle", {
        header: "Detalle",
    }),

    columnHelper<FacturasResponse>().accessor("estado", {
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
    columnHelper<FacturasResponse>().display({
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
                        htmlFor="EditarFacturas"

                    >
                        <NotebookPen className="w-4 h-4" />
                        <span>Editar</span>
                    </label>
                </div>
            );
        },
    }),

];
