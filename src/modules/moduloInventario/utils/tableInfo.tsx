import type { ColumnDef } from "@tanstack/react-table";
import { columnHelper } from "../../../layouts/dashBoardLayout/table/constants/helper";
import { BadgeCheck, CircleX, Edit, Trash2 } from "lucide-react";
import type { InventarioInfo } from "../types/inventarioType";
import type { CategoriaInfo } from "../types/categoriaType";

export const columnsCategoria = (
  onEstado: (id: number, estadoActual: number) => void,
  onEdit: (id: number) => void,
): ColumnDef<CategoriaInfo, any>[] => [
  columnHelper<CategoriaInfo>().accessor("nombre", {
    header: "Nombre",
    cell: (info) => info.getValue(),
  }),
  columnHelper<CategoriaInfo>().accessor("estado", {
    header: "Estado",
    cell: ({ getValue }) => {
      const value = getValue();
      return (
        <span
          className={`px-3 py-1 rounded-3xl ${value === "Inactivo" ? "bg-red-200" : "bg-green-200"}`}
        >
          {value}
        </span>
      );
    },
  }),
  columnHelper<CategoriaInfo>().display({
    id: "acciones",
    header: "Acciones",
    cell: ({ row }) => {
      const { categoriaID, estadoID, estado } = row.original;
      const label = estado === "Activo" ? "Inactivo" : "Activo";
      return (
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onEstado(categoriaID, estadoID)}
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border shadow-sm transition-all duration-150
                            ${label === "Activo" ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100" : "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100"}`}
          >
            {label === "Activo" ? (
              <BadgeCheck className="w-4 h-4" />
            ) : (
              <CircleX className="w-4 h-4" />
            )}
            <span>{label}</span>
          </button>
          <button
            type="button"
            onClick={() => onEdit(categoriaID)}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#30618C]/10 text-[#30618C] border border-[#30618C]/30 shadow-sm hover:bg-[#30618C]/20 hover:shadow-md transition-all duration-150 text-xs font-medium"
          >
            <Edit className="w-4 h-4" />
            <span>Editar</span>
          </button>
        </div>
      );
    },
  }),
];

export const columnsInventario = (
  onEstado: (id: string, estadoActual: number) => void,
  onEdit: (id: string) => void,
  onEliminar: (id: string, nombre: string) => void,
): ColumnDef<InventarioInfo, any>[] => [
  columnHelper<InventarioInfo>().accessor("nombre", {
    header: "Nombre",
    cell: (info) => info.getValue(),
  }),
  columnHelper<InventarioInfo>().accessor("nombreCategoria", {
    header: "Categoría",
    cell: (info) => info.getValue(),
  }),
  columnHelper<InventarioInfo>().accessor("stock", {
    header: "Stock",
    cell: (info) => info.getValue(),
  }),
  columnHelper<InventarioInfo>().accessor("descripcion", {
    header: "Descripción",
    cell: (info) => info.getValue(),
  }),
  columnHelper<InventarioInfo>().accessor("estado", {
    header: "Estado",
    cell: ({ getValue }) => {
      const value = getValue();
      const color = value === "Activo" ? "bg-green-200" : "bg-red-200";
      return <span className={`px-3 py-1 rounded-3xl ${color}`}>{value}</span>;
    },
  }),
  columnHelper<InventarioInfo>().display({
    id: "acciones",
    header: "Acciones",
    cell: ({ row }) => {
      const { inventarioID, estadoID, estado, nombre } = row.original;
      const isActivo = estado === "Activo";
      return (
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onEstado(inventarioID, estadoID)}
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border shadow-sm transition-all duration-150
                            ${isActivo ? "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100" : "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"}`}
          >
            {isActivo ? (
              <CircleX className="w-4 h-4" />
            ) : (
              <BadgeCheck className="w-4 h-4" />
            )}
            <span>{isActivo ? "Inhabilitar" : "Activar"}</span>
          </button>
          <button
            type="button"
            onClick={() => onEdit(inventarioID)}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#30618C]/10 text-[#30618C] border border-[#30618C]/30 shadow-sm hover:bg-[#30618C]/20 hover:shadow-md transition-all duration-150 text-xs font-medium"
          >
            <Edit className="w-4 h-4" />
            <span>Editar</span>
          </button>
          <button
            type="button"
            onClick={() => onEliminar(inventarioID, nombre)}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-50 text-red-700 border border-red-200 shadow-sm hover:bg-red-100 transition-all duration-150 text-xs font-medium"
          >
            <Trash2 className="w-4 h-4" />
            <span>Eliminar</span>
          </button>
        </div>
      );
    },
  }),
];
