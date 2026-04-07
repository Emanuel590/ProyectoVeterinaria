import { type ColumnDef } from "@tanstack/react-table";
import { columnHelper } from "../../../layouts/dashBoardLayout/table/constants/helper";
import { BadgeCheck, NotebookPen } from "lucide-react";
import type { ProveedorResponse } from "../types/proveedorInfo";

export const columnsProv = (
  onDetalle: (proveedor: ProveedorResponse) => void,
  onEstado: (id: string) => void,
  onEdit: (id: string) => void
): ColumnDef<ProveedorResponse, any>[] => [
  columnHelper<ProveedorResponse>().accessor("nombreInventario", {
    header: "Producto",
    cell: ({ getValue, row }) => {
      const proveedor = row.original;
      const value = getValue();

      return (
        <label
          htmlFor="FacDetalle"
          className="cursor-pointer"
          onClick={() => onDetalle(proveedor)}
        >
          {value || "Sin producto"}
        </label>
      );
    },
  }),

  columnHelper<ProveedorResponse>().accessor("precio", {
    header: "Precio",
  }),

  columnHelper<ProveedorResponse>().accessor("numero", {
    header: "Número",
  }),

  columnHelper<ProveedorResponse>().accessor("email", {
    header: "Email",
  }),

  columnHelper<ProveedorResponse>().accessor("cantidad", {
    header: "Cantidad",
  }),

  columnHelper<ProveedorResponse>().accessor("pagado", {
    header: "Pagado",
  }),

  columnHelper<ProveedorResponse>().accessor("fechaCompra", {
    header: "Fecha Compra",
  }),

  columnHelper<ProveedorResponse>().accessor("estado", {
    header: "Estado",
    cell: ({ getValue }) => {
      const value = getValue();

      if (value === "Pendiente") {
        return (
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-yellow-200 rounded-3xl">
              {value}
            </span>
          </div>
        );
      } else if (value === "Cancelada") {
        return (
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-red-200 rounded-3xl">
              {value}
            </span>
          </div>
        );
      }

      return (
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-green-200 rounded">
            {value}
          </span>
        </div>
      );
    },
  }),

  columnHelper<ProveedorResponse>().display({
    id: "acciones",
    header: "Acciones",
    cell: ({ row }) => {
      const proveedor = row.original;

      return (
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onEstado(proveedor.proveedorID)}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full 
              bg-emerald-50 text-emerald-700 border border-emerald-200 
              shadow-sm hover:bg-emerald-100 hover:shadow-md 
              transition-all duration-150 text-xs font-medium"
          >
            <BadgeCheck className="w-4 h-4" />
            <span>Estado</span>
          </button>

          <button
            type="button"
            onClick={() => onEdit(proveedor.proveedorID)}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full 
              bg-[#30618C]/10 text-[#30618C] border border-[#30618C]/30 
              shadow-sm hover:bg-[#30618C]/20 hover:shadow-md 
              transition-all duration-150 text-xs font-medium cursor-pointer"
          >
            <NotebookPen className="w-4 h-4" />
            <span>Editar</span>
          </button>
        </div>
      );
    },
  }),
];