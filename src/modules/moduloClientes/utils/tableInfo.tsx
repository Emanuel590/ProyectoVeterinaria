import type { ColumnDef } from "@tanstack/react-table";
import { columnHelper } from "../../../layouts/dashBoardLayout/table/constants/helper";
import { BadgeCheck, CircleX, Edit, Ellipsis } from "lucide-react";
import type { ClienteResponse } from "../types/clientesinfo";
import { formatFecha } from "../../../global/utils/formatFecha";
import { formatTelefono } from "../../../global/utils/formatTelefono";





export const columnsCliente = (
  onEdit: (id: string) => void,
  onDetalle: (id: string) => void,
  onEstado: (id: string) => void,
  onPromover: (id: string, nombre: string) => void
): ColumnDef<ClienteResponse, any>[] => [
    columnHelper<ClienteResponse>().accessor("nombre", {
      header: "Nombre",
      cell: ({ row }) => (
        <button
          type="button"
          onClick={() => onDetalle(row.original.userID)}
          className="cursor-pointer text-left hover:underline"
        >
          {row.original.nombre}
        </button>
      ),
    }),

    columnHelper<ClienteResponse>().accessor("correo", {
      header: "Correo",
      cell: (info) => info.getValue(),
    }),

    columnHelper<ClienteResponse>().accessor("fecha", {
      header: "Fecha de nacimiento",
      cell: ({ getValue }) => {
        const value = getValue();
        return formatFecha(value);
      },
    }),

    columnHelper<ClienteResponse>().accessor("telefono", {
      header: "Telefono",
      cell: ({ getValue }) => {
        const value= getValue();
        return formatTelefono(value);
      },
    }),

    columnHelper<ClienteResponse>().accessor("estado", {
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

    columnHelper<ClienteResponse>().display({
      id: "acciones",
      header: "Acciones",
      cell: ({ row }) => {
        const id = row.original.userID;
        const nombre = row.original.nombre;
        const estado = row.original.estado;
        const value = estado === "Activo" ? "Inactivo" : "Activo";

        return (
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onEstado(id)}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full 
                ${value === "Activo" ? "text-emerald-700 bg-emerald-50" : "bg-red-50 text-red-700 border border-red-200 shadow-sm hover:bg-red-100"} border border-emerald-200 
              shadow-sm hover:bg-emerald-100 hover:shadow-md
              transition-all duration-150 text-xs font-medium cursor-pointer`}
            >
              {
                value === "Activo" ? <BadgeCheck className="w-4 h-4" /> : <CircleX className="w-4 h-4"/>}
              <span>{
                value
              }</span>
            </button>

            <button
              type="button"
              onClick={() => onEdit(id)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full 
              bg-[#30618C]/10 text-[#30618C] border border-[#30618C]/30 
              shadow-sm hover:bg-[#30618C]/20 hover:shadow-md 
              transition-all duration-150 text-xs font-medium cursor-pointer"
            >
              <Edit className="w-4 h-4" />
              <span>Editar</span>
            </button>

            <button
              type="button"
              onClick={() => onPromover(id, nombre)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-2xl
              bg-[#278A71]/10 text-[#278A71] border border-[#278A71]/30
              shadow-sm hover:bg-[#278A71]/20 hover:shadow-md
              transition-all duration-150 text-xs font-medium cursor-pointer"
            >
              <Ellipsis className="w-4 h-4" />
            </button>
          </div>
        );
      },
    }),
  ];